# One event state module drives the screens and the Tour

All of Ana's fake data and its rules (Event features, Feature status, Payment status, choices, "today") live in one frontend module, and both the Platform screens and the Tour change it only through its actions. The Tour is a fixed script of those same actions, not a separate set of screens or a recording, so the visitor's choices carry through and the Tour can be exited and resumed at any step. This module is the only automated test seam; screens and animations are checked by eye.
