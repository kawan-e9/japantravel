CC ?= cc
CFLAGS ?= -std=c11 -Wall -Wextra -O2

all: itinerary_demo libitinerary_core.so

itinerary_demo: main.c itinerary_core.c itinerary_core.h
	$(CC) $(CFLAGS) -o $@ main.c itinerary_core.c

libitinerary_core.so: itinerary_core.c itinerary_core.h
	$(CC) $(CFLAGS) -fPIC -shared -o $@ itinerary_core.c

clean:
	rm -f itinerary_demo libitinerary_core.so
