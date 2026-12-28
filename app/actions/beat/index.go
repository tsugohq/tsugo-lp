package beat

import (
	"github.com/tsugohq/tsugo-lp/app/models"
	"go.tsugo.dev/sdk"
	"golang.org/x/time/rate"
)

// Visitor comes from app/hooks/beat.ts, which reads the session.
type Visitor struct {
	Visitor string `json:"visitor"`
}

// Index is the WebSocket at /beat.
func Index(c *tsugo.Ctx[Visitor], _ tsugo.None) (*tsugo.Socket, error) {
	visitor := c.Values.Visitor

	return tsugo.NewSocket(func(window *tsugo.Connection) tsugo.Handlers {
		models.OpenBeat(visitor, window)

		limit := rate.NewLimiter(30, 30)

		return tsugo.Handlers{
			Message: func(pad tsugo.Message) error {
				if limit.Allow() {
					models.PressPad(visitor, pad.Text)
				}

				return nil
			},

			Close: func() { models.CloseBeat(visitor, window) },
		}
	}), nil
}
