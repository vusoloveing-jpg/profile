import time as t

name = "Vũ Hương Giang"
star = "⭐"

for _ in range(int((len(name) - 1) / 2)):
  print(" ", end="")
  t.sleep(0.05)
print(star)

for i in range(1, len(name) + 1):
  for _ in range(int((len(name) - i) / 2)):
    print(" ", end="")
    t.sleep(0.05)
  print("*", end="")
  for j in range(0, i):
    print(name[j], end="")
    t.sleep(0.05)
  print("*", end="")
  print()

tc = "[@@@]"
for _ in range(3):
  for _ in range(int((len(name) / 2 - len(tc) / 2) + 1)):
    print(" ", end="")
    t.sleep(0.05)
  print(tc)