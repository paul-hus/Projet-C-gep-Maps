from math import sqrt  # pylint: disable=unused-import
while True:
    try:
        dist = float(eval(input("px ? = ")))  # pylint: disable=eval-used
    except KeyboardInterrupt:
        break
    print(str(round(0.0651850606523033 * dist, 2)) + " m")
