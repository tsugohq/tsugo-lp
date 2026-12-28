package beat

import (
	"bytes"
	"io"
	"net/http"

	"github.com/tsugohq/tsugo-lp/app/models"
	"go.tsugo.dev/sdk"
)

// Wav answers GET /beat/wav: the beat of this visitor, as a file.
func Wav(c *tsugo.Ctx[Visitor], _ tsugo.None) (*http.Response, error) {
	pads, ok := models.FindBeat(c.Values.Visitor)

	if !ok {
		return nil, tsugo.ErrNotFound
	}

	file := bytes.NewReader(models.PlayBeat(pads))

	header := http.Header{
		"Content-Type":        {"audio/wav"},
		"Content-Disposition": {`attachment; filename="my-beat.wav"`},
		"Cache-Control":       {"no-store"},
	}

	return &http.Response{Header: header, Body: io.NopCloser(file)}, nil
}
