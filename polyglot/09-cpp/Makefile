CXX ?= c++
CXXFLAGS ?= -std=c++17 -Wall -Wextra -O2

all: route_optimizer

route_optimizer: route_optimizer.cpp
	$(CXX) $(CXXFLAGS) -o $@ $<

clean:
	rm -f route_optimizer
