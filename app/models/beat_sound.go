package models

import (
	"bytes"
	"encoding/binary"
	"math"
)

const (
	perSecond = 44100
	stepTime  = 0.245
	bars      = 4

	// The last sounds end after the last step.
	tail = 0.5
)

var notes = [steps]float64{523, 587, 659, 784, 880, 784, 1046, 659}

// PlayBeat makes a WAV file with the same sounds as app/lib/sound.ts.
func PlayBeat(pads Pads) []byte {
	sound := make([]float64, seconds(stepTime*steps*bars+tail))

	for bar := range bars {
		for step := range steps {
			start := seconds(stepTime * float64(bar*steps+step))

			for voice := range voices {
				if pads[voice][step] {
					hit(sound[start:], voice, step)
				}
			}
		}
	}

	return wav(sound)
}

func hit(sound []float64, voice, step int) {
	switch voice {
	case 0:
		tone(sound, math.Sin, 165, 44, 0.26, 0.6)

	case 1:
		tone(sound, square, 1250, 820, 0.05, 0.09)

	case 2:
		tone(sound, triangle, notes[step], notes[step]-1, 0.34, 0.22)

	case 3:
		woof(sound)
	}
}

// tone adds a sound that goes from one note to another, and becomes quiet.
func tone(sound []float64, wave func(float64) float64, from, to, length, volume float64) {
	phase := 0.0

	for i := range seconds(length) {
		now := float64(i) / perSecond

		phase += 2 * math.Pi * slide(from, to, now/length) / perSecond
		sound[i] += wave(phase) * loudness(now, 0.008, length, volume)
	}
}

// woof is a rough sound through a filter that opens and closes, as a mouth does.
func woof(sound []float64) {
	const (
		length = 0.2
		rise   = 0.045
	)

	phase, low, band := 0.0, 0.0, 0.0

	for i := range seconds(length) {
		now := float64(i) / perSecond
		note, mouth := slide(300, 560, now/rise), slide(700, 1500, now/rise)

		if now > rise {
			rest := (now - rise) / (length - rise)
			note, mouth = slide(560, 170, rest), slide(1500, 520, rest)
		}

		phase += 2 * math.Pi * note / perSecond

		gate := 2 * math.Sin(math.Pi*mouth/perSecond)
		low += gate * band
		band += gate * (saw(phase) - low - band/1.6)

		sound[i] += band / 1.6 * loudness(now, 0.02, length, 0.55)
	}
}

// slide goes from one value to another. "at" is from 0 to 1.
func slide(from, to, at float64) float64 { return from * math.Pow(to/from, at) }

func loudness(now, rise, length, volume float64) float64 {
	const quiet = 0.0001

	if now < rise {
		return slide(quiet, volume, now/rise)
	}

	return slide(volume, quiet, (now-rise)/(length-rise))
}

func square(phase float64) float64 { return math.Copysign(1, math.Sin(phase)) }

func triangle(phase float64) float64 { return 2 / math.Pi * math.Asin(math.Sin(phase)) }

func saw(phase float64) float64 { return 2 * (phase/(2*math.Pi) - math.Round(phase/(2*math.Pi))) }

func seconds(time float64) int { return int(time * perSecond) }

// wav writes the 44 bytes of the header, and then 16 bits for each point of the sound.
func wav(sound []float64) []byte {
	const (
		pcm        = 1
		channels   = 1
		pointBytes = 2
	)

	var file bytes.Buffer

	size := uint32(len(sound) * pointBytes)

	file.WriteString("RIFF")
	write(&file, 36+size)
	file.WriteString("WAVEfmt ")
	write(&file, uint32(16), uint16(pcm), uint16(channels), uint32(perSecond), uint32(perSecond*pointBytes), uint16(pointBytes), uint16(8*pointBytes))
	file.WriteString("data")
	write(&file, size)

	points := make([]int16, len(sound))

	for i, point := range sound {
		points[i] = int16(math.Tanh(point) * math.MaxInt16)
	}

	write(&file, points)

	return file.Bytes()
}

// A buffer in the memory gives no error.
func write(file *bytes.Buffer, values ...any) {
	for _, value := range values {
		_ = binary.Write(file, binary.LittleEndian, value)
	}
}
