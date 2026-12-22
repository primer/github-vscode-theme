// Package fixtures shows Go syntax.
package fixtures

import (
	"context"
	"errors"
	"fmt"
	"regexp"
	"strings"
	"time"
)

const (
	MaxRetries         = 3
	Pi         float64 = 3.14159
	Greeting           = "Hello\tWorld\n"
	Raw                = `raw string with \n no escapes`
)

type Weekday int

const (
	Sunday Weekday = iota
	Monday
	Tuesday
)

var (
	ErrNotFound = errors.New("not found")
	pattern     = regexp.MustCompile(`^\d{3}-\d{4}$`)
)

// Shape is implemented by all shapes.
type Shape interface {
	Area() float64
	fmt.Stringer
}

type Rect struct {
	Width, Height float64
	Tags          map[string][]string `json:"tags,omitempty"`
}

func (r Rect) Area() float64 { return r.Width * r.Height }

func (r *Rect) String() string {
	return fmt.Sprintf("Rect(%.2f x %.2f)", r.Width, r.Height)
}

func Map[T, U any](items []T, fn func(T) U) []U {
	out := make([]U, 0, len(items))
	for _, item := range items {
		out = append(out, fn(item))
	}
	return out
}

func Find(ctx context.Context, items []string, target string) (int, error) {
	ctx, cancel := context.WithTimeout(ctx, 2*time.Second)
	defer cancel()

	results := make(chan int, 1)
	go func() {
		for i, item := range items {
			if strings.EqualFold(item, target) {
				results <- i
				return
			}
		}
		close(results)
	}()

	select {
	case i, ok := <-results:
		if !ok {
			return -1, fmt.Errorf("find %q: %w", target, ErrNotFound)
		}
		return i, nil
	case <-ctx.Done():
		return -1, ctx.Err()
	}
}

func Classify(value interface{}) string {
	switch v := value.(type) {
	case nil:
		return "nil"
	case int, int64:
		return "integer"
	case string:
		if pattern.MatchString(v) {
			return "phone"
		}
		fallthrough
	default:
		return fmt.Sprint(v, 'x', 0x1F, 1e3, true)
	}
}
