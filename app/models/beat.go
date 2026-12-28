// Package models has the data of the actions in Go.
package models

import (
	"encoding/json"
	"sync"

	"go.tsugo.dev/sdk"
)

const (
	voices = 4
	steps  = 8

	// mostWindows is for all the people together. A window needs little memory, but the server is small.
	mostWindows = 2000
	isFull      = 4013
)

// Pads has the voices, and each voice has its steps. It goes to the browser as a list of lists.
type Pads [voices][steps]bool

// beat is the drum machine of one person, in all the windows that they have open.
type beat struct {
	pads    Pads
	windows map[*tsugo.Connection]bool
}

// Go runs the connections at the same time, so the data needs a lock.
var (
	lock  sync.Mutex
	beats = map[string]*beat{}
	open  int
)

// firstPads is here so that the machine is not empty.
var firstPads = Pads{
	{0: true, 4: true},
	{2: true, 6: true},
	{0: true, 3: true, 6: true},
}

// OpenBeat gives a new window the pads that the person already has.
func OpenBeat(visitor string, window *tsugo.Connection) {
	lock.Lock()

	defer lock.Unlock()

	if open >= mostWindows {
		window.Close(isFull, "The page has too many people now")

		return
	}

	one := beats[visitor]

	if one == nil {
		one = &beat{pads: firstPads, windows: map[*tsugo.Connection]bool{}}
		beats[visitor] = one
	}

	one.windows[window] = true
	open++

	one.send(window)
}

// CloseBeat forgets the pads with the last window.
func CloseBeat(visitor string, window *tsugo.Connection) {
	lock.Lock()

	defer lock.Unlock()

	one := beats[visitor]

	if one == nil || !one.windows[window] {
		return
	}

	delete(one.windows, window)
	open--

	if len(one.windows) == 0 {
		delete(beats, visitor)
	}
}

// PressPad changes one pad, and only the windows of this person hear about it. The text is [voice, step].
func PressPad(visitor, text string) {
	var pad [2]int

	if json.Unmarshal([]byte(text), &pad) != nil {
		return
	}

	voice, step := pad[0], pad[1]

	if voice < 0 || voice >= voices || step < 0 || step >= steps {
		return
	}

	lock.Lock()

	defer lock.Unlock()

	one := beats[visitor]

	if one == nil {
		return
	}

	one.pads[voice][step] = !one.pads[voice][step]

	for window := range one.windows {
		one.send(window)
	}
}

// FindBeat gives a copy of the pads.
func FindBeat(visitor string) (Pads, bool) {
	lock.Lock()

	defer lock.Unlock()

	one := beats[visitor]

	if one == nil {
		return Pads{}, false
	}

	return one.pads, true
}

// An error only says that this window closed, and CloseBeat removes it.
func (b *beat) send(window *tsugo.Connection) {
	text, _ := json.Marshal(b.pads)

	_ = window.Send(tsugo.Message{Text: string(text)})
}
