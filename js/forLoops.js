// 🔁🔁🔁 PYTHON FOR LOOPS – ULTIMATE COMPREHENSIVE GUIDE 🔁🔁🔁
// The most detailed, beginner-friendly guide to Python For Loops!
// Featuring: Aria's Music Playlist Engine, 6 Sections, Flowcharts, Memory Diagrams, 20 Exercises!

var forLoops = {
    title: "Python For Loops – Complete Mastery",
    description: "Master Python For Loops with Aria's Music Playlist Engine!",
    breadcrumb: ["Control Flow", "For Loops"],

    sections: [

        // ─── SECTION 1: INTRO ─────────────────────────────────────
        {
            id: "for-story-intro",
            title: "🎵 Aria's Playlist Engine – Introduction to For Loops",
            content: `
                <h3>🎵 Aria's Playlist Engine – Why We Need For Loops!</h3>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">🎧</div>
                        <h4 class="beginner-tip-title">Meet Aria – Building a Music Playlist Engine!</h4>
                    </div>
                    <p style="font-size:18px;line-height:1.9;color:var(--text-primary);">
                        Aria is a 20-year-old music tech student building a playlist engine in Python.
                        She has thousands of songs to process — and she needs to go through
                        <strong>EACH ONE</strong> automatically!
                    </p>
                    <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;margin-top:10px;font-size:14px;">
# ❌ Aria's first (terrible) attempt:
songs = ["Bohemian Rhapsody", "Imagine", "Hey Jude", "Yesterday"]

# Do I access each one manually?!
print(songs[0])  # Bohemian Rhapsody
print(songs[1])  # Imagine
print(songs[2])  # Hey Jude
print(songs[3])  # Yesterday
# What if I have 10,000 songs?! 😱</pre>
                    <p style="font-size:17px;line-height:1.9;color:var(--text-primary);margin-top:10px;">
                        <strong>The solution: for loops!</strong> Automatically visit EVERY item
                        in a collection — lists, strings, ranges, dictionaries — one by one!
                    </p>
                </div>

                <div class="visual-container">
                    <h4>🔁 What Is a For Loop? — Visual Anatomy</h4>
                    <svg viewBox="0 0 900 580" style="max-width:100%;height:auto;">
                        <rect width="900" height="580" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="24" font-weight="bold">Python For Loop – Complete Anatomy</text>

                        <!-- The list/iterable -->
                        <text x="450" y="68" text-anchor="middle" fill="#94a3b8" font-size="14">songs = ["Bohemian", "Imagine", "Hey Jude", "Yesterday"]</text>

                        <!-- List items as boxes -->
                        <rect x="110" y="80" width="150" height="40" fill="#1e293b" stroke="#10b981" stroke-width="2" rx="6"/>
                        <text x="185" y="105" text-anchor="middle" fill="#10b981" font-size="12" font-weight="bold">[0] "Bohemian"</text>

                        <rect x="275" y="80" width="150" height="40" fill="#1e293b" stroke="#3b82f6" stroke-width="2" rx="6"/>
                        <text x="350" y="105" text-anchor="middle" fill="#3b82f6" font-size="12" font-weight="bold">[1] "Imagine"</text>

                        <rect x="440" y="80" width="150" height="40" fill="#1e293b" stroke="#f59e0b" stroke-width="2" rx="6"/>
                        <text x="515" y="105" text-anchor="middle" fill="#f59e0b" font-size="12" font-weight="bold">[2] "Hey Jude"</text>

                        <rect x="605" y="80" width="150" height="40" fill="#1e293b" stroke="#ec4899" stroke-width="2" rx="6"/>
                        <text x="680" y="105" text-anchor="middle" fill="#ec4899" font-size="12" font-weight="bold">[3] "Yesterday"</text>

                        <!-- Arrow pointing down to loop mechanism -->
                        <line x1="450" y1="125" x2="450" y2="155" stroke="#818cf8" stroke-width="3" marker-end="url(#fArrowBlue)"/>
                        <text x="470" y="145" fill="#818cf8" font-size="11">Iterate</text>

                        <!-- For loop syntax box -->
                        <rect x="200" y="160" width="500" height="55" fill="#1e293b" stroke="#818cf8" stroke-width="3" rx="10"/>
                        <text x="450" y="185" text-anchor="middle" fill="#e2e8f0" font-size="16" font-family="monospace">for <tspan fill="#10b981" font-weight="bold">song</tspan> in <tspan fill="#f59e0b" font-weight="bold">songs</tspan>:</text>
                        <text x="450" y="205" text-anchor="middle" fill="#94a3b8" font-size="12">↑ variable     ↑ iterable (list, string, range...)</text>

                        <!-- Iteration steps -->
                        <rect x="60" y="235" width="180" height="90" fill="#1e293b" stroke="#10b981" stroke-width="2" rx="8"/>
                        <text x="150" y="258" text-anchor="middle" fill="#10b981" font-size="13" font-weight="bold">Iteration 1</text>
                        <text x="150" y="278" text-anchor="middle" fill="#e2e8f0" font-size="12">song = "Bohemian"</text>
                        <text x="150" y="298" text-anchor="middle" fill="#94a3b8" font-size="11">→ print(song)</text>
                        <text x="150" y="315" text-anchor="middle" fill="#818cf8" font-size="10">▶ Playing...</text>

                        <text x="255" y="280" fill="#818cf8" font-size="16">→</text>

                        <rect x="270" y="235" width="180" height="90" fill="#1e293b" stroke="#3b82f6" stroke-width="2" rx="8"/>
                        <text x="360" y="258" text-anchor="middle" fill="#3b82f6" font-size="13" font-weight="bold">Iteration 2</text>
                        <text x="360" y="278" text-anchor="middle" fill="#e2e8f0" font-size="12">song = "Imagine"</text>
                        <text x="360" y="298" text-anchor="middle" fill="#94a3b8" font-size="11">→ print(song)</text>
                        <text x="360" y="315" text-anchor="middle" fill="#818cf8" font-size="10">▶ Playing...</text>

                        <text x="465" y="280" fill="#818cf8" font-size="16">→</text>

                        <rect x="480" y="235" width="180" height="90" fill="#1e293b" stroke="#f59e0b" stroke-width="2" rx="8"/>
                        <text x="570" y="258" text-anchor="middle" fill="#f59e0b" font-size="13" font-weight="bold">Iteration 3</text>
                        <text x="570" y="278" text-anchor="middle" fill="#e2e8f0" font-size="12">song = "Hey Jude"</text>
                        <text x="570" y="298" text-anchor="middle" fill="#94a3b8" font-size="11">→ print(song)</text>
                        <text x="570" y="315" text-anchor="middle" fill="#818cf8" font-size="10">▶ Playing...</text>

                        <text x="675" y="280" fill="#818cf8" font-size="16">→</text>

                        <rect x="690" y="235" width="180" height="90" fill="#1e293b" stroke="#ec4899" stroke-width="2" rx="8"/>
                        <text x="780" y="258" text-anchor="middle" fill="#ec4899" font-size="13" font-weight="bold">Iteration 4</text>
                        <text x="780" y="278" text-anchor="middle" fill="#e2e8f0" font-size="12">song = "Yesterday"</text>
                        <text x="780" y="298" text-anchor="middle" fill="#94a3b8" font-size="11">→ print(song)</text>
                        <text x="780" y="315" text-anchor="middle" fill="#818cf8" font-size="10">▶ Playing...</text>

                        <!-- Arrow to end -->
                        <line x1="450" y1="335" x2="450" y2="365" stroke="#ef4444" stroke-width="3" marker-end="url(#fArrowRed)"/>

                        <rect x="300" y="365" width="300" height="45" fill="#1e293b" stroke="#ef4444" stroke-width="3" rx="20"/>
                        <text x="450" y="393" text-anchor="middle" fill="#ef4444" font-size="15" font-weight="bold">✅ All items visited! Loop ends.</text>

                        <!-- Key properties -->
                        <rect x="50" y="425" width="800" height="60" fill="#1e293b" stroke="#818cf8" stroke-width="2" rx="10"/>
                        <text x="450" y="450" text-anchor="middle" fill="#818cf8" font-size="16" font-weight="bold">3 Key Properties of For Loops</text>
                        <text x="80" y="473" fill="#10b981" font-size="12" font-weight="bold">✅ Automatic:</text>
                        <text x="165" y="473" fill="#e2e8f0" font-size="11">Visits each item, no manual counting</text>
                        <text x="365" y="473" fill="#3b82f6" font-size="12" font-weight="bold">✅ Finite:</text>
                        <text x="430" y="473" fill="#e2e8f0" font-size="11">Ends when all items visited</text>
                        <text x="620" y="473" fill="#f59e0b" font-size="12" font-weight="bold">✅ Clean:</text>
                        <text x="680" y="473" fill="#e2e8f0" font-size="11">No counter needed, less error-prone</text>

                        <!-- for vs while comparison -->
                        <rect x="50" y="498" width="800" height="70" fill="#1e293b" stroke="#ec4899" stroke-width="2" rx="10"/>
                        <text x="450" y="520" text-anchor="middle" fill="#ec4899" font-size="14" font-weight="bold">for vs while – The Key Difference</text>
                        <text x="80" y="543" fill="#10b981" font-size="12" font-weight="bold">for:</text>
                        <text x="115" y="543" fill="#e2e8f0" font-size="11">"Do this for EACH item in this collection" — knows when to stop</text>
                        <text x="480" y="543" fill="#f59e0b" font-size="12" font-weight="bold">while:</text>
                        <text x="525" y="543" fill="#e2e8f0" font-size="11">"Keep doing this UNTIL condition is False" — you control the stop</text>

                        <defs>
                            <marker id="fArrowBlue" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                                <polygon points="0 0, 10 3, 0 6" fill="#818cf8"/>
                            </marker>
                            <marker id="fArrowRed" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                                <polygon points="0 0, 10 3, 0 6" fill="#ef4444"/>
                            </marker>
                            <marker id="fArrowGreen" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                                <polygon points="0 0, 10 3, 0 6" fill="#10b981"/>
                            </marker>
                        </defs>
                    </svg>
                </div>

                <div class="info-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4>Real Life For Loops – You Do Them Every Day!</h4>
                        <pre style="background:#000;color:#0f0;padding:14px;border-radius:8px;font-size:14px;">
# Real life is FULL of for loops:

"For EACH student in the class → check attendance"
"For EACH item in my cart → scan and total"
"For EACH song in playlist → play it"
"For EACH page in the book → read it"
"For EACH email in inbox → check if important"

# In Python:
for student in class_list:
    check_attendance(student)

# The KEY difference from while:
# while → you must manage the counter yourself
# for   → Python handles everything automatically!

# Think of it like:
# while = driving a manual car (you shift gears)
# for   = driving an automatic car (car handles gears)</pre>
                    </div>
                </div>

                <div class="visual-container">
                    <h4>🧠 How For Loops Work in Memory</h4>
                    <svg viewBox="0 0 900 440" style="max-width:100%;height:auto;">
                        <rect width="900" height="440" fill="#0f172a"/>
                        <text x="450" y="34" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">For Loop – Step-by-Step Memory Trace</text>
                        <text x="450" y="56" text-anchor="middle" fill="#94a3b8" font-size="13">for song in ["A", "B", "C"]:  print(song)</text>

                        <!-- Step 1 -->
                        <rect x="30" y="75" width="200" height="160" fill="#1e293b" stroke="#10b981" stroke-width="2" rx="8"/>
                        <text x="130" y="98" text-anchor="middle" fill="#10b981" font-size="14" font-weight="bold">Step 1: First Item</text>
                        <rect x="50" y="110" width="160" height="28" fill="#0f172a" stroke="#818cf8" stroke-width="1" rx="4"/>
                        <text x="130" y="129" text-anchor="middle" fill="#e2e8f0" font-size="12" font-family="monospace">song → "A"</text>
                        <text x="130" y="155" text-anchor="middle" fill="#94a3b8" font-size="11">Python grabs list[0]</text>
                        <text x="130" y="172" text-anchor="middle" fill="#94a3b8" font-size="11">Assigns it to 'song'</text>
                        <text x="130" y="192" text-anchor="middle" fill="#10b981" font-size="12">Runs body: print("A")</text>
                        <text x="130" y="220" text-anchor="middle" fill="#818cf8" font-size="11">Output so far: A</text>

                        <text x="245" y="155" fill="#818cf8" font-size="20">→</text>

                        <!-- Step 2 -->
                        <rect x="265" y="75" width="200" height="160" fill="#1e293b" stroke="#3b82f6" stroke-width="2" rx="8"/>
                        <text x="365" y="98" text-anchor="middle" fill="#3b82f6" font-size="14" font-weight="bold">Step 2: Second Item</text>
                        <rect x="285" y="110" width="160" height="28" fill="#0f172a" stroke="#818cf8" stroke-width="1" rx="4"/>
                        <text x="365" y="129" text-anchor="middle" fill="#e2e8f0" font-size="12" font-family="monospace">song → "B"</text>
                        <text x="365" y="155" text-anchor="middle" fill="#94a3b8" font-size="11">Python grabs list[1]</text>
                        <text x="365" y="172" text-anchor="middle" fill="#94a3b8" font-size="11">REASSIGNS 'song'</text>
                        <text x="365" y="192" text-anchor="middle" fill="#3b82f6" font-size="12">Runs body: print("B")</text>
                        <text x="365" y="220" text-anchor="middle" fill="#818cf8" font-size="11">Output so far: A, B</text>

                        <text x="480" y="155" fill="#818cf8" font-size="20">→</text>

                        <!-- Step 3 -->
                        <rect x="500" y="75" width="200" height="160" fill="#1e293b" stroke="#f59e0b" stroke-width="2" rx="8"/>
                        <text x="600" y="98" text-anchor="middle" fill="#f59e0b" font-size="14" font-weight="bold">Step 3: Third Item</text>
                        <rect x="520" y="110" width="160" height="28" fill="#0f172a" stroke="#818cf8" stroke-width="1" rx="4"/>
                        <text x="600" y="129" text-anchor="middle" fill="#e2e8f0" font-size="12" font-family="monospace">song → "C"</text>
                        <text x="600" y="155" text-anchor="middle" fill="#94a3b8" font-size="11">Python grabs list[2]</text>
                        <text x="600" y="172" text-anchor="middle" fill="#94a3b8" font-size="11">REASSIGNS 'song'</text>
                        <text x="600" y="192" text-anchor="middle" fill="#f59e0b" font-size="12">Runs body: print("C")</text>
                        <text x="600" y="220" text-anchor="middle" fill="#818cf8" font-size="11">Output so far: A, B, C</text>

                        <text x="715" y="155" fill="#818cf8" font-size="20">→</text>

                        <!-- Step 4: Exit -->
                        <rect x="735" y="75" width="140" height="160" fill="#1e293b" stroke="#ef4444" stroke-width="2" rx="8"/>
                        <text x="805" y="98" text-anchor="middle" fill="#ef4444" font-size="14" font-weight="bold">Step 4: Done!</text>
                        <text x="805" y="130" text-anchor="middle" fill="#ef4444" font-size="12">No more items</text>
                        <text x="805" y="150" text-anchor="middle" fill="#ef4444" font-size="12">in the list.</text>
                        <text x="805" y="180" text-anchor="middle" fill="#ef4444" font-size="12" font-weight="bold">EXIT loop</text>
                        <text x="805" y="220" text-anchor="middle" fill="#818cf8" font-size="11">Final: A, B, C</text>

                        <!-- Memory notes -->
                        <rect x="50" y="260" width="800" height="165" fill="#1e293b" stroke="#ec4899" stroke-width="2" rx="10"/>
                        <text x="450" y="288" text-anchor="middle" fill="#ec4899" font-size="16" font-weight="bold">🧠 What Happens in Memory</text>

                        <text x="80" y="315" fill="#f59e0b" font-size="13" font-weight="bold">Iterator Object:</text>
                        <text x="240" y="315" fill="#e2e8f0" font-size="12">Python creates a hidden iterator from the list. It tracks the current position.</text>

                        <text x="80" y="340" fill="#f59e0b" font-size="13" font-weight="bold">Variable Reuse:</text>
                        <text x="240" y="340" fill="#e2e8f0" font-size="12">'song' is NOT a new variable each time. It's the SAME variable reassigned each iteration.</text>

                        <text x="80" y="365" fill="#f59e0b" font-size="13" font-weight="bold">After Loop:</text>
                        <text x="240" y="365" fill="#e2e8f0" font-size="12">'song' still exists and holds the LAST value ("C"). It's NOT destroyed!</text>

                        <text x="80" y="390" fill="#f59e0b" font-size="13" font-weight="bold">Original List:</text>
                        <text x="240" y="390" fill="#e2e8f0" font-size="12">The list itself is NOT modified by the for loop. It stays ["A", "B", "C"].</text>

                        <text x="80" y="415" fill="#ef4444" font-size="12" font-weight="bold">⚠️ KEY:</text>
                        <text x="150" y="415" fill="#ef4444" font-size="12">for loops CANNOT cause infinite loops (unlike while) because the iterable has a finite end!</text>
                    </svg>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>For Loop Variable Survives After the Loop!</h4>
                        <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;font-size:14px;">
# The loop variable STILL EXISTS after the loop ends!
for song in ["A", "B", "C"]:
    pass

print(song)  # "C" — it holds the LAST value!

# ⚠️ This can cause bugs:
for i in range(5):
    pass
print(i)  # 4 — still exists!

# Be careful not to accidentally use it later
# thinking it has some other value!

# Also: if the list is EMPTY, the variable is NEVER created!
for item in []:
    pass
# print(item)  # ❌ NameError! 'item' was never assigned!</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# ARIA'S PLAYLIST ENGINE – FOR LOOP INTRODUCTION

print("=" * 65)
print("🎵 ARIA'S MUSIC PLAYLIST ENGINE")
print("=" * 65)
print()

# Without for loop (terrible approach)
print("❌ WITHOUT FOR LOOP:")
songs = ["Bohemian Rhapsody", "Imagine", "Hey Jude", "Yesterday"]
print(f"  Playing: {songs[0]}")
print(f"  Playing: {songs[1]}")
print(f"  Playing: {songs[2]}")
print(f"  Playing: {songs[3]}")
print("  (What if there are 10,000 songs?!)")
print()

# With for loop (smart approach!)
print("✅ WITH FOR LOOP:")
for song in songs:
    print(f"  🎵 Now playing: {song}")
print(f"  ✅ Playlist complete! ({len(songs)} songs)")
print()

# The variable after the loop
print("AFTER THE LOOP:")
print(f"  'song' still exists: '{song}'")
print(f"  It holds the LAST value!")
print()

# How it compares to while
print("FOR vs WHILE:")
print("  While loop version (more code, error-prone):")
i = 0
while i < len(songs):
    print(f"    {songs[i]}")
    i += 1

print()
print("  For loop version (clean, automatic!):")
for s in songs:
    print(f"    {s}")
print()

# Key insight
print("KEY INSIGHT:")
print("  for → iterates over items automatically")
print("  No counter needed, no infinite loop risk!")
print("  Works with: lists, strings, ranges, dicts, files...")`,
                explanation: `🎵 <strong>For Loop Introduction Complete!</strong><br><br>

<strong>What Is a For Loop?</strong><br>
• Visits EACH item in a collection automatically<br>
• No manual counter needed<br>
• Cannot cause infinite loops!<br><br>

<strong>Syntax:</strong><br>
• <code>for variable in iterable:</code><br>
• Body indented with 4 spaces<br>
• Variable gets reassigned each iteration<br><br>

<strong>Aria's Insight:</strong><br>
"Why manage counters when Python does it for you?" 🎵`
            }
        },

        // ─── SECTION 2: ITERABLES – range(), LISTS, STRINGS, DICTS ──
        {
            id: "for-iterables",
            title: "📦 Iterables – range(), Lists, Strings, Dicts",
            content: `
                <h3>📦 What Can You Iterate Over?</h3>
                <p style="font-size:18px;line-height:1.9;font-weight:500;">
                    A for loop works with any <strong>iterable</strong> — anything Python can go through
                    one item at a time. The most common are: <strong>range()</strong>, lists, strings,
                    tuples, dictionaries, sets, and files.
                </p>

                <div class="visual-container">
                    <h4>📦 All Python Iterables</h4>
                    <svg viewBox="0 0 900 780" style="max-width:100%;height:auto;">
                        <rect width="900" height="780" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">Python Iterables – What For Loops Can Traverse</text>

                        <!-- range() -->
                        <rect x="30" y="55" width="410" height="170" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="235" y="80" text-anchor="middle" fill="#10b981" font-size="16" font-weight="bold">1. range() — Number Sequences</text>
                        <text x="50" y="105" fill="#e2e8f0" font-size="12" font-family="monospace">range(5)          → 0, 1, 2, 3, 4</text>
                        <text x="50" y="125" fill="#e2e8f0" font-size="12" font-family="monospace">range(2, 8)       → 2, 3, 4, 5, 6, 7</text>
                        <text x="50" y="145" fill="#e2e8f0" font-size="12" font-family="monospace">range(0, 10, 2)   → 0, 2, 4, 6, 8</text>
                        <text x="50" y="165" fill="#e2e8f0" font-size="12" font-family="monospace">range(10, 0, -1)  → 10, 9, 8, ..., 1</text>
                        <text x="50" y="190" fill="#f59e0b" font-size="12" font-weight="bold">Syntax: range(start, stop, step)</text>
                        <text x="50" y="208" fill="#94a3b8" font-size="11">stop is EXCLUDED! range(5) = 0 to 4, not 0 to 5</text>

                        <!-- Lists -->
                        <rect x="460" y="55" width="410" height="170" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="10"/>
                        <text x="665" y="80" text-anchor="middle" fill="#3b82f6" font-size="16" font-weight="bold">2. Lists — Ordered Collections</text>
                        <text x="480" y="105" fill="#e2e8f0" font-size="12" font-family="monospace">for song in ["A", "B", "C"]:</text>
                        <text x="480" y="125" fill="#e2e8f0" font-size="12" font-family="monospace">    print(song)</text>
                        <text x="480" y="150" fill="#e2e8f0" font-size="12" font-family="monospace">for num in [10, 20, 30]:</text>
                        <text x="480" y="170" fill="#e2e8f0" font-size="12" font-family="monospace">    print(num * 2)</text>
                        <text x="480" y="195" fill="#f59e0b" font-size="12" font-weight="bold">Most common iterable!</text>
                        <text x="480" y="210" fill="#94a3b8" font-size="11">Items can be any type: str, int, mixed</text>

                        <!-- Strings -->
                        <rect x="30" y="240" width="410" height="140" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="10"/>
                        <text x="235" y="265" text-anchor="middle" fill="#f59e0b" font-size="16" font-weight="bold">3. Strings — Character by Character</text>
                        <text x="50" y="290" fill="#e2e8f0" font-size="12" font-family="monospace">for char in "Hello":</text>
                        <text x="50" y="310" fill="#e2e8f0" font-size="12" font-family="monospace">    print(char)  # H, e, l, l, o</text>
                        <text x="50" y="340" fill="#f59e0b" font-size="12" font-weight="bold">Each character is one iteration</text>
                        <text x="50" y="358" fill="#94a3b8" font-size="11">Great for text processing, counting letters</text>

                        <!-- Tuples -->
                        <rect x="460" y="240" width="410" height="140" fill="#1e293b" stroke="#ec4899" stroke-width="3" rx="10"/>
                        <text x="665" y="265" text-anchor="middle" fill="#ec4899" font-size="16" font-weight="bold">4. Tuples — Immutable Sequences</text>
                        <text x="480" y="290" fill="#e2e8f0" font-size="12" font-family="monospace">for coord in (10, 20, 30):</text>
                        <text x="480" y="310" fill="#e2e8f0" font-size="12" font-family="monospace">    print(coord)</text>
                        <text x="480" y="340" fill="#ec4899" font-size="12" font-weight="bold">Works exactly like lists</text>
                        <text x="480" y="358" fill="#94a3b8" font-size="11">But tuples can't be modified</text>

                        <!-- Dictionaries -->
                        <rect x="30" y="395" width="840" height="175" fill="#1e293b" stroke="#8b5cf6" stroke-width="3" rx="10"/>
                        <text x="450" y="420" text-anchor="middle" fill="#8b5cf6" font-size="16" font-weight="bold">5. Dictionaries — Keys, Values, or Both!</text>

                        <text x="50" y="450" fill="#10b981" font-size="13" font-weight="bold">Keys (default):</text>
                        <text x="50" y="468" fill="#e2e8f0" font-size="12" font-family="monospace">for key in my_dict:  # iterates over KEYS</text>

                        <text x="50" y="495" fill="#3b82f6" font-size="13" font-weight="bold">Values:</text>
                        <text x="50" y="513" fill="#e2e8f0" font-size="12" font-family="monospace">for val in my_dict.values():  # iterates over VALUES</text>

                        <text x="50" y="540" fill="#f59e0b" font-size="13" font-weight="bold">Both (key + value):</text>
                        <text x="50" y="558" fill="#e2e8f0" font-size="12" font-family="monospace">for key, val in my_dict.items():  # TUPLE UNPACKING</text>

                        <!-- enumerate & zip -->
                        <rect x="30" y="585" width="410" height="120" fill="#1e293b" stroke="#06b6d4" stroke-width="3" rx="10"/>
                        <text x="235" y="610" text-anchor="middle" fill="#06b6d4" font-size="16" font-weight="bold">6. enumerate() — Index + Value</text>
                        <text x="50" y="635" fill="#e2e8f0" font-size="12" font-family="monospace">for i, song in enumerate(songs):</text>
                        <text x="50" y="655" fill="#e2e8f0" font-size="12" font-family="monospace">    print(f"{i}: {song}")</text>
                        <text x="50" y="680" fill="#06b6d4" font-size="12" font-weight="bold">Get index AND value automatically!</text>
                        <text x="50" y="695" fill="#94a3b8" font-size="11">enumerate(songs, start=1) to start from 1</text>

                        <rect x="460" y="585" width="410" height="120" fill="#1e293b" stroke="#ef4444" stroke-width="3" rx="10"/>
                        <text x="665" y="610" text-anchor="middle" fill="#ef4444" font-size="16" font-weight="bold">7. zip() — Parallel Iteration</text>
                        <text x="480" y="635" fill="#e2e8f0" font-size="12" font-family="monospace">for name, score in zip(names, scores):</text>
                        <text x="480" y="655" fill="#e2e8f0" font-size="12" font-family="monospace">    print(f"{name}: {score}")</text>
                        <text x="480" y="680" fill="#ef4444" font-size="12" font-weight="bold">Iterate two+ lists at once!</text>
                        <text x="480" y="695" fill="#94a3b8" font-size="11">Stops at the shortest list</text>

                        <!-- Critical note -->
                        <rect x="30" y="720" width="840" height="45" fill="#1e293b" stroke="#ef4444" stroke-width="2" rx="8"/>
                        <text x="450" y="748" text-anchor="middle" fill="#ef4444" font-size="13" font-weight="bold">⚠️ range() stops BEFORE the end value! range(5) → 0,1,2,3,4 NOT 0,1,2,3,4,5</text>
                    </svg>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>Critical: range() – stop Value Is EXCLUDED!</h4>
                        <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;font-size:14px;">
# The most common beginner mistake with range()!

# range(n) → starts at 0, stops BEFORE n
for i in range(5):
    print(i)  # 0, 1, 2, 3, 4  ← NOT 5!

# range(start, stop) → starts at start, stops BEFORE stop
for i in range(1, 6):
    print(i)  # 1, 2, 3, 4, 5  ← NOT 6!

# range(start, stop, step) → increments by step
for i in range(0, 10, 3):
    print(i)  # 0, 3, 6, 9  ← NOT 10!

# Negative step for counting DOWN
for i in range(5, 0, -1):
    print(i)  # 5, 4, 3, 2, 1  ← NOT 0!

# ❌ Common mistake:
for i in range(10, 0):     # EMPTY! Can't count up from 10 to 0
    print(i)               # Nothing prints!

# ✅ Fix:
for i in range(10, 0, -1): # Need -1 step to count DOWN
    print(i)               # 10, 9, 8, ... 1</pre>
                    </div>
                </div>

                <div class="info-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4>enumerate() and zip() – Power Tools!</h4>
                        <pre style="background:#000;color:#0f0;padding:14px;border-radius:8px;font-size:14px;">
# enumerate() — when you need the INDEX too
songs = ["Bohemian", "Imagine", "Hey Jude"]

# ❌ Old way (manual counter)
i = 0
for song in songs:
    print(f"{i}: {song}")
    i += 1

# ✅ Pythonic way (enumerate!)
for i, song in enumerate(songs):
    print(f"{i}: {song}")

# Start from 1 instead of 0:
for i, song in enumerate(songs, start=1):
    print(f"Track {i}: {song}")

# zip() — iterate multiple lists in parallel
names = ["Alice", "Bob", "Carol"]
scores = [95, 87, 92]

# ❌ Old way
for i in range(len(names)):
    print(f"{names[i]}: {scores[i]}")

# ✅ Pythonic way (zip!)
for name, score in zip(names, scores):
    print(f"{name}: {score}")

# Combine enumerate + zip!
for i, (name, score) in enumerate(zip(names, scores), 1):
    print(f"{i}. {name}: {score}")</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# ALL ITERABLES DEMONSTRATED

print("=" * 65)
print("📦 ALL PYTHON ITERABLES")
print("=" * 65)
print()

# 1. range()
print("1. range() – Number Sequences:")
print("   range(5):       ", list(range(5)))
print("   range(2, 7):    ", list(range(2, 7)))
print("   range(0, 10, 2):", list(range(0, 10, 2)))
print("   range(5, 0, -1):", list(range(5, 0, -1)))
print()

# 2. Lists
print("2. Lists:")
genres = ["Rock", "Jazz", "Pop", "Classical"]
for genre in genres:
    print(f"   🎵 {genre}")
print()

# 3. Strings
print("3. Strings (character by character):")
word = "MUSIC"
for char in word:
    print(f"   Letter: {char}")
print()

# 4. Dictionaries
print("4. Dictionaries:")
ratings = {"Bohemian Rhapsody": 5, "Imagine": 4, "Hey Jude": 5}
print("   Keys:")
for key in ratings:
    print(f"     {key}")
print("   Values:")
for val in ratings.values():
    print(f"     {val} stars")
print("   Both (items):")
for song, rating in ratings.items():
    stars = "⭐" * rating
    print(f"     {song}: {stars}")
print()

# 5. enumerate()
print("5. enumerate() – Index + Value:")
playlist = ["Track A", "Track B", "Track C"]
for i, track in enumerate(playlist, start=1):
    print(f"   {i}. {track}")
print()

# 6. zip() – Parallel iteration
print("6. zip() – Two Lists Together:")
artists = ["Queen", "Lennon", "Beatles"]
songs = ["Bohemian Rhapsody", "Imagine", "Hey Jude"]
for artist, song in zip(artists, songs):
    print(f"   {artist} → {song}")
print()

# 7. Nested iteration
print("7. Nested For – Playlists × Songs:")
playlists = {"Morning": ["Song A", "Song B"], "Night": ["Song X", "Song Y"]}
for name, tracks in playlists.items():
    print(f"   📂 {name}:")
    for track in tracks:
        print(f"      🎵 {track}")`,
                explanation: `📦 <strong>All Iterables Mastered!</strong><br><br>

<strong>7 Iterables:</strong><br>
• <code>range()</code> — number sequences<br>
• Lists — ordered collections<br>
• Strings — character by character<br>
• Tuples — immutable sequences<br>
• Dicts — keys, values, or items<br>
• <code>enumerate()</code> — index + value<br>
• <code>zip()</code> — parallel iteration<br><br>

<strong>Key Rule:</strong><br>
<code>range(stop)</code> EXCLUDES the stop value!<br><br>

<strong>Aria's Tip:</strong><br>
"enumerate for track numbers, zip for artist–song pairs!" 🎵`
            }
        },

        // ─── SECTION 3: BREAK, CONTINUE, ELSE ───────────────────
        {
            id: "for-break-continue-else",
            title: "🎮 break, continue & for...else",
            content: `
                <h3>🎮 Controlling For Loops – break, continue & else</h3>
                <p style="font-size:18px;line-height:1.9;font-weight:500;">
                    Just like with while loops, you can control for loop execution with
                    <strong>break</strong>, <strong>continue</strong>, and the unique <strong>for...else</strong> pattern!
                </p>

                <div class="visual-container">
                    <h4>🎮 break, continue & else in For Loops</h4>
                    <svg viewBox="0 0 900 600" style="max-width:100%;height:auto;">
                        <rect width="900" height="600" fill="#0f172a"/>
                        <text x="450" y="34" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">For Loop Control Flow</text>

                        <!-- BREAK -->
                        <rect x="30" y="55" width="270" height="250" fill="#1e293b" stroke="#ef4444" stroke-width="3" rx="10"/>
                        <text x="165" y="83" text-anchor="middle" fill="#ef4444" font-size="18" font-weight="bold">🛑 break</text>
                        <text x="165" y="103" text-anchor="middle" fill="#94a3b8" font-size="12">EXIT the entire loop NOW</text>

                        <text x="50" y="130" fill="#e2e8f0" font-size="12" font-family="monospace">songs = ["A", "B", "C", "D"]</text>
                        <text x="50" y="150" fill="#e2e8f0" font-size="12" font-family="monospace">for song in songs:</text>
                        <text x="50" y="170" fill="#ef4444" font-size="12" font-family="monospace">    if song == "C":</text>
                        <text x="50" y="190" fill="#ef4444" font-size="12" font-family="monospace">        break</text>
                        <text x="50" y="210" fill="#e2e8f0" font-size="12" font-family="monospace">    print(song)</text>

                        <text x="50" y="240" fill="#10b981" font-size="12">Output: A, B</text>
                        <text x="50" y="258" fill="#94a3b8" font-size="11">"C" and "D" never processed</text>
                        <text x="50" y="276" fill="#f59e0b" font-size="11">Aria: "Found a bad track? Stop!"</text>

                        <!-- CONTINUE -->
                        <rect x="315" y="55" width="270" height="250" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="10"/>
                        <text x="450" y="83" text-anchor="middle" fill="#f59e0b" font-size="18" font-weight="bold">⏭️ continue</text>
                        <text x="450" y="103" text-anchor="middle" fill="#94a3b8" font-size="12">SKIP this item, go to next</text>

                        <text x="335" y="130" fill="#e2e8f0" font-size="12" font-family="monospace">songs = ["A", "B", "C", "D"]</text>
                        <text x="335" y="150" fill="#e2e8f0" font-size="12" font-family="monospace">for song in songs:</text>
                        <text x="335" y="170" fill="#f59e0b" font-size="12" font-family="monospace">    if song == "C":</text>
                        <text x="335" y="190" fill="#f59e0b" font-size="12" font-family="monospace">        continue</text>
                        <text x="335" y="210" fill="#e2e8f0" font-size="12" font-family="monospace">    print(song)</text>

                        <text x="335" y="240" fill="#10b981" font-size="12">Output: A, B, D</text>
                        <text x="335" y="258" fill="#94a3b8" font-size="11">"C" skipped, loop continues!</text>
                        <text x="335" y="276" fill="#f59e0b" font-size="11">Aria: "Skip that track, play next!"</text>

                        <!-- FOR...ELSE -->
                        <rect x="600" y="55" width="270" height="250" fill="#1e293b" stroke="#8b5cf6" stroke-width="3" rx="10"/>
                        <text x="735" y="83" text-anchor="middle" fill="#8b5cf6" font-size="18" font-weight="bold">✅ for...else</text>
                        <text x="735" y="103" text-anchor="middle" fill="#94a3b8" font-size="12">else runs if NO break</text>

                        <text x="620" y="130" fill="#e2e8f0" font-size="12" font-family="monospace">for song in songs:</text>
                        <text x="620" y="150" fill="#e2e8f0" font-size="12" font-family="monospace">    if song == "X":</text>
                        <text x="620" y="170" fill="#e2e8f0" font-size="12" font-family="monospace">        print("Found!")</text>
                        <text x="620" y="190" fill="#e2e8f0" font-size="12" font-family="monospace">        break</text>
                        <text x="620" y="210" fill="#8b5cf6" font-size="12" font-family="monospace">else:</text>
                        <text x="620" y="230" fill="#8b5cf6" font-size="12" font-family="monospace">    print("Not found")</text>

                        <text x="620" y="258" fill="#10b981" font-size="12">If break → else SKIPPED</text>
                        <text x="620" y="276" fill="#ef4444" font-size="12">If no break → else RUNS</text>

                        <!-- Comparison: for vs while with break/continue -->
                        <rect x="30" y="325" width="840" height="130" fill="#1e293b" stroke="#818cf8" stroke-width="2" rx="10"/>
                        <text x="450" y="353" text-anchor="middle" fill="#818cf8" font-size="16" font-weight="bold">🔑 Key Difference: continue in for vs while</text>

                        <text x="60" y="383" fill="#10b981" font-size="13" font-weight="bold">For loop + continue:</text>
                        <text x="250" y="383" fill="#e2e8f0" font-size="12">No infinite loop risk! Python automatically moves to the next item.</text>

                        <text x="60" y="410" fill="#ef4444" font-size="13" font-weight="bold">While loop + continue:</text>
                        <text x="260" y="410" fill="#e2e8f0" font-size="12">⚠️ DANGEROUS! Must update counter BEFORE continue or infinite loop!</text>

                        <text x="60" y="440" fill="#f59e0b" font-size="12" font-weight="bold">This is why for loops are SAFER than while loops for iteration!</text>

                        <!-- Search pattern -->
                        <rect x="30" y="470" width="840" height="115" fill="#1e293b" stroke="#10b981" stroke-width="2" rx="10"/>
                        <text x="450" y="498" text-anchor="middle" fill="#10b981" font-size="16" font-weight="bold">🔍 The Search Pattern (for...else)</text>

                        <text x="60" y="525" fill="#e2e8f0" font-size="12" font-family="monospace">for item in collection:        # Check each item</text>
                        <text x="60" y="543" fill="#e2e8f0" font-size="12" font-family="monospace">    if item == target:          # Found it?</text>
                        <text x="60" y="561" fill="#10b981" font-size="12" font-family="monospace">        process(item); break    # Yes → process and stop!</text>
                        <text x="60" y="579" fill="#ef4444" font-size="12" font-family="monospace">else: print("Not found!")       # No → searched everything, not found</text>
                    </svg>
                </div>

                <div class="info-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4>Practical Patterns with break &amp; continue</h4>
                        <pre style="background:#000;color:#0f0;padding:14px;border-radius:8px;font-size:14px;">
# Pattern 1: Find first match
playlist = ["rock", "jazz", "pop", "classical", "jazz"]
for song in playlist:
    if song == "jazz":
        print(f"Found first jazz at playlist!")
        break

# Pattern 2: Filter/skip items
scores = [85, -1, 92, 0, 78, -1, 88]
valid_scores = []
for score in scores:
    if score < 0:
        continue  # Skip invalid scores
    valid_scores.append(score)
print(valid_scores)  # [85, 92, 0, 78, 88]

# Pattern 3: Process until limit
total = 0
expenses = [50, 30, 80, 40, 25]
budget = 150
for expense in expenses:
    if total + expense > budget:
        print(f"Budget exceeded! Stopping.")
        break
    total += expense
print(f"Spent: {total}")

# Pattern 4: Search with for...else
primes = [2, 3, 5, 7, 11, 13]
target = 8
for prime in primes:
    if prime == target:
        print(f"{target} is prime!")
        break
else:
    print(f"{target} is NOT in prime list")</pre>
                    </div>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>Don't Modify a List While Iterating Over It!</h4>
                        <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;font-size:14px;">
# ❌ DANGEROUS – Modifying list during iteration!
numbers = [1, 2, 3, 4, 5]
for num in numbers:
    if num % 2 == 0:
        numbers.remove(num)  # ❌ Shifts indices! Skips items!
print(numbers)  # [1, 3, 5]? NO! Result is unpredictable!

# ✅ SAFE – Create a new list
numbers = [1, 2, 3, 4, 5]
odd_numbers = [num for num in numbers if num % 2 != 0]
print(odd_numbers)  # [1, 3, 5] ✅

# ✅ ALSO SAFE – Iterate over a COPY
numbers = [1, 2, 3, 4, 5]
for num in numbers[:]:  # [:] creates a copy!
    if num % 2 == 0:
        numbers.remove(num)
print(numbers)  # [1, 3, 5] ✅</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# BREAK, CONTINUE & FOR...ELSE

print("=" * 65)
print("🎮 FOR LOOP CONTROL STATEMENTS")
print("=" * 65)
print()

playlist = ["Rock Anthem", "Jazz Night", "Pop Hit", "Classical Dawn", "Blues Evening"]

# BREAK – Stop at first Jazz
print("🛑 BREAK – Stop at Jazz:")
for song in playlist:
    if "Jazz" in song:
        print(f"   ⚠️ Found jazz: {song} – stopping!")
        break
    print(f"   🎵 Playing: {song}")
print()

# CONTINUE – Skip Classical
print("⏭️ CONTINUE – Skip Classical:")
for song in playlist:
    if "Classical" in song:
        print(f"   ⏭️ Skipping: {song}")
        continue
    print(f"   🎵 Playing: {song}")
print()

# FOR...ELSE – Search pattern
print("✅ FOR...ELSE – Search:")
target = "Metal Fury"
for song in playlist:
    if song == target:
        print(f"   🎉 Found '{target}'!")
        break
else:
    print(f"   ❌ '{target}' not in playlist")
print()

# Practical: Filter scores
print("📊 FILTER WITH CONTINUE:")
scores = [95, -1, 88, 0, 72, -1, 91, 65]
valid = []
skipped = 0
for score in scores:
    if score < 0:
        skipped += 1
        continue
    valid.append(score)
print(f"   Valid scores: {valid}")
print(f"   Skipped: {skipped}")
print(f"   Average: {sum(valid) / len(valid):.1f}")
print()

# Budget spending with break
print("💰 BUDGET SPENDING:")
budget = 100
prices = [25, 30, 15, 40, 20, 35]
cart = []
spent = 0
for price in prices:
    if spent + price > budget:
        print(f"   ⛔ \${price} exceeds budget. Stopping!")
        break
    cart.append(price)
    spent += price
    print(f"   ✅ Added \${price} (total: \${spent})")
else:
    print("   All items fit in budget!")
print(f"   Cart: {cart}, Spent: \${spent}, Left: \${budget - spent}")`,
                explanation: `🎮 <strong>Loop Control Mastered!</strong><br><br>

<strong>Three Controls:</strong><br>
• <code>break</code> — exit loop completely<br>
• <code>continue</code> — skip to next item<br>
• <code>for...else</code> — else if no break<br><br>

<strong>Key Advantage Over while:</strong><br>
continue is SAFE in for loops — no infinite loop risk!<br><br>

<strong>Aria's Tip:</strong><br>
"break to stop playback, continue to skip a track!" 🎵`
            }
        },

        // ─── SECTION 4: LIST COMPREHENSIONS ──────────────────────
        {
            id: "for-comprehensions",
            title: "⚡ List Comprehensions & Generator Expressions",
            content: `
                <h3>⚡ List Comprehensions – One-Line For Loops!</h3>
                <p style="font-size:18px;line-height:1.9;font-weight:500;">
                    List comprehensions are Python's most powerful shortcut — they let you
                    create lists from for loops in a <strong>single line</strong>!
                    They're faster, cleaner, and more Pythonic.
                </p>

                <div class="visual-container">
                    <h4>⚡ List Comprehension Anatomy</h4>
                    <svg viewBox="0 0 900 620" style="max-width:100%;height:auto;">
                        <rect width="900" height="620" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">List Comprehension – Visual Breakdown</text>

                        <!-- Basic syntax -->
                        <rect x="50" y="55" width="800" height="80" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="450" y="85" text-anchor="middle" fill="#e2e8f0" font-size="18" font-family="monospace">[<tspan fill="#f59e0b">expression</tspan>  for  <tspan fill="#10b981">variable</tspan>  in  <tspan fill="#3b82f6">iterable</tspan>  if  <tspan fill="#ec4899">condition</tspan>]</text>
                        <text x="200" y="120" fill="#f59e0b" font-size="12">↑ what to create</text>
                        <text x="365" y="120" fill="#10b981" font-size="12">↑ loop var</text>
                        <text x="490" y="120" fill="#3b82f6" font-size="12">↑ source</text>
                        <text x="640" y="120" fill="#ec4899" font-size="12">↑ filter (optional)</text>

                        <!-- Transform example -->
                        <rect x="50" y="150" width="390" height="130" fill="#1e293b" stroke="#f59e0b" stroke-width="2" rx="10"/>
                        <text x="245" y="178" text-anchor="middle" fill="#f59e0b" font-size="15" font-weight="bold">Transform (Map)</text>
                        <text x="70" y="200" fill="#94a3b8" font-size="12">Regular for loop:</text>
                        <text x="70" y="218" fill="#e2e8f0" font-size="12" font-family="monospace">squares = []</text>
                        <text x="70" y="234" fill="#e2e8f0" font-size="12" font-family="monospace">for x in range(5):</text>
                        <text x="70" y="250" fill="#e2e8f0" font-size="12" font-family="monospace">    squares.append(x**2)</text>
                        <text x="70" y="270" fill="#10b981" font-size="12" font-family="monospace">→ [x**2 for x in range(5)]</text>

                        <!-- Filter example -->
                        <rect x="460" y="150" width="390" height="130" fill="#1e293b" stroke="#ec4899" stroke-width="2" rx="10"/>
                        <text x="655" y="178" text-anchor="middle" fill="#ec4899" font-size="15" font-weight="bold">Filter</text>
                        <text x="480" y="200" fill="#94a3b8" font-size="12">Regular for loop:</text>
                        <text x="480" y="218" fill="#e2e8f0" font-size="12" font-family="monospace">evens = []</text>
                        <text x="480" y="234" fill="#e2e8f0" font-size="12" font-family="monospace">for x in range(10):</text>
                        <text x="480" y="250" fill="#e2e8f0" font-size="12" font-family="monospace">    if x % 2 == 0: evens.append(x)</text>
                        <text x="480" y="270" fill="#10b981" font-size="12" font-family="monospace">→ [x for x in range(10) if x%2==0]</text>

                        <!-- Transform + Filter -->
                        <rect x="50" y="295" width="800" height="80" fill="#1e293b" stroke="#3b82f6" stroke-width="2" rx="10"/>
                        <text x="450" y="320" text-anchor="middle" fill="#3b82f6" font-size="15" font-weight="bold">Transform + Filter (Both!)</text>
                        <text x="80" y="345" fill="#e2e8f0" font-size="13" font-family="monospace">upper_long = [s.upper() for s in songs if len(s) &gt; 5]</text>
                        <text x="80" y="365" fill="#94a3b8" font-size="11">Filter: only songs longer than 5 chars → Transform: make uppercase</text>

                        <!-- Nested comprehension -->
                        <rect x="50" y="390" width="800" height="80" fill="#1e293b" stroke="#8b5cf6" stroke-width="2" rx="10"/>
                        <text x="450" y="415" text-anchor="middle" fill="#8b5cf6" font-size="15" font-weight="bold">Nested Comprehension</text>
                        <text x="80" y="440" fill="#e2e8f0" font-size="13" font-family="monospace">matrix = [[i*j for j in range(4)] for i in range(3)]</text>
                        <text x="80" y="460" fill="#94a3b8" font-size="11">Creates: [[0,0,0,0], [0,1,2,3], [0,2,4,6]]</text>

                        <!-- Other comprehension types -->
                        <rect x="50" y="485" width="260" height="65" fill="#1e293b" stroke="#06b6d4" stroke-width="2" rx="8"/>
                        <text x="180" y="508" text-anchor="middle" fill="#06b6d4" font-size="13" font-weight="bold">Dict Comprehension</text>
                        <text x="70" y="530" fill="#e2e8f0" font-size="11" font-family="monospace">{k:v for k,v in items}</text>
                        <text x="70" y="545" fill="#94a3b8" font-size="10">Uses {curly braces}</text>

                        <rect x="325" y="485" width="260" height="65" fill="#1e293b" stroke="#ef4444" stroke-width="2" rx="8"/>
                        <text x="455" y="508" text-anchor="middle" fill="#ef4444" font-size="13" font-weight="bold">Set Comprehension</text>
                        <text x="345" y="530" fill="#e2e8f0" font-size="11" font-family="monospace">{x for x in items}</text>
                        <text x="345" y="545" fill="#94a3b8" font-size="10">Unique values only</text>

                        <rect x="600" y="485" width="250" height="65" fill="#1e293b" stroke="#f59e0b" stroke-width="2" rx="8"/>
                        <text x="725" y="508" text-anchor="middle" fill="#f59e0b" font-size="13" font-weight="bold">Generator Expression</text>
                        <text x="620" y="530" fill="#e2e8f0" font-size="11" font-family="monospace">(x for x in items)</text>
                        <text x="620" y="545" fill="#94a3b8" font-size="10">Lazy, memory efficient</text>

                        <!-- Performance note -->
                        <rect x="50" y="565" width="800" height="42" fill="#1e293b" stroke="#10b981" stroke-width="2" rx="8"/>
                        <text x="450" y="592" text-anchor="middle" fill="#10b981" font-size="13" font-weight="bold">⚡ List comprehensions are ~30% FASTER than regular for loops for creating lists!</text>
                    </svg>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>Readability Limit – Don't Overdo Comprehensions!</h4>
                        <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;font-size:14px;">
# ❌ TOO COMPLEX – nobody can read this!
result = [f(x,y) for x in range(10) for y in range(10) if x != y if g(x) > 0 if h(y) < 5]

# ✅ READABLE – use a regular for loop instead
result = []
for x in range(10):
    for y in range(10):
        if x != y and g(x) > 0 and h(y) < 5:
            result.append(f(x, y))

# RULE: If comprehension exceeds ~80 chars or has 2+ conditions,
# use a regular for loop for readability!

# ❌ Also avoid side effects in comprehensions:
[print(x) for x in range(5)]  # Works but BAD practice!
# ✅ Use a regular for loop for side effects:
for x in range(5):
    print(x)</pre>
                    </div>
                </div>

                <div class="info-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4>Generator Expressions – Memory-Efficient For Loops</h4>
                        <pre style="background:#000;color:#0f0;padding:14px;border-radius:8px;font-size:14px;">
# List comprehension: creates ENTIRE list in memory
big_list = [x**2 for x in range(1000000)]
# ❌ Uses ~8MB of memory!

# Generator expression: creates values ONE AT A TIME
big_gen = (x**2 for x in range(1000000))
# ✅ Uses almost NO memory!

# Use generators with sum(), max(), min(), any(), all()
total = sum(x**2 for x in range(1000000))  # No extra list!
biggest = max(x**2 for x in range(100))

# When to use which:
# List comprehension: need to access items multiple times
# Generator: need to iterate ONCE (sum, max, any, all)</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# LIST COMPREHENSIONS & GENERATORS

print("=" * 65)
print("⚡ LIST COMPREHENSIONS")
print("=" * 65)
print()

# Basic transform
print("1. TRANSFORM (Map):")
numbers = [1, 2, 3, 4, 5]
squares = [x**2 for x in numbers]
print(f"   Numbers: {numbers}")
print(f"   Squares: {squares}")
print()

# Filter
print("2. FILTER:")
scores = [45, 82, 91, 55, 73, 98, 62]
passed = [s for s in scores if s >= 70]
print(f"   All scores: {scores}")
print(f"   Passed (>=70): {passed}")
print()

# Transform + Filter
print("3. TRANSFORM + FILTER:")
songs = ["Rock Anthem", "Jazz Night", "Pop", "Classical Dawn", "Blues"]
long_upper = [s.upper() for s in songs if len(s) > 4]
print(f"   Songs: {songs}")
print(f"   Long + Upper: {long_upper}")
print()

# With enumerate
print("4. WITH ENUMERATE:")
indexed = [f"#{i+1}: {s}" for i, s in enumerate(songs)]
print(f"   {indexed}")
print()

# Nested comprehension
print("5. NESTED (Matrix):")
matrix = [[i*j for j in range(1, 5)] for i in range(1, 4)]
for row in matrix:
    print(f"   {row}")
print()

# Dict comprehension
print("6. DICT COMPREHENSION:")
word = "banana"
char_count = {ch: word.count(ch) for ch in set(word)}
print(f"   '{word}' char counts: {char_count}")
print()

# Set comprehension
print("7. SET COMPREHENSION:")
words = ["hello", "world", "hello", "python", "world"]
unique_lengths = {len(w) for w in words}
print(f"   Words: {words}")
print(f"   Unique lengths: {unique_lengths}")
print()

# Generator vs list
print("8. GENERATOR EXPRESSION:")
gen_sum = sum(x**2 for x in range(101))
print(f"   Sum of squares 0-100: {gen_sum}")
all_positive = all(x > 0 for x in [1, 2, 3])
any_big = any(x > 50 for x in scores)
print(f"   All positive [1,2,3]? {all_positive}")
print(f"   Any score > 50? {any_big}")`,
                explanation: `⚡ <strong>Comprehensions Mastered!</strong><br><br>

<strong>Types:</strong><br>
• List: <code>[expr for x in iterable]</code><br>
• Dict: <code>{k:v for k,v in items}</code><br>
• Set: <code>{expr for x in iterable}</code><br>
• Generator: <code>(expr for x in iterable)</code><br><br>

<strong>Key Rule:</strong><br>
If it's too long to read, use a regular for loop!<br><br>

<strong>Aria's Tip:</strong><br>
"Comprehensions for creating lists, generators for big data!" 🎵`
            }
        },

        // ─── SECTION 5: NESTED FOR LOOPS & ADVANCED PATTERNS ─────
        {
            id: "for-nested-advanced",
            title: "🔬 Nested For Loops & Advanced Patterns",
            content: `
                <h3>🔬 Nested For Loops & Advanced Iteration Patterns</h3>
                <p style="font-size:18px;line-height:1.9;font-weight:500;">
                    Nested for loops are essential for working with 2D data — grids, matrices,
                    tables, and combinations. Plus, learn powerful iteration tools from
                    Python's <strong>itertools</strong> module!
                </p>

                <div class="visual-container">
                    <h4>🔬 Nested For Loop Execution</h4>
                    <svg viewBox="0 0 900 480" style="max-width:100%;height:auto;">
                        <rect width="900" height="480" fill="#0f172a"/>
                        <text x="450" y="34" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">Nested For Loop – Step-by-Step Execution</text>

                        <!-- Outer loop -->
                        <rect x="30" y="55" width="840" height="270" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="10" opacity="0.8"/>
                        <text x="450" y="80" text-anchor="middle" fill="#3b82f6" font-size="16" font-weight="bold">OUTER: for artist in ["Queen", "Beatles", "Lennon"]</text>

                        <!-- Inner loop -->
                        <rect x="60" y="95" width="790" height="130" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="8"/>
                        <text x="455" y="115" text-anchor="middle" fill="#10b981" font-size="13" font-weight="bold">INNER: for song in artist_songs[artist]</text>

                        <!-- Queen -->
                        <rect x="80" y="128" width="230" height="80" fill="#1e293b" stroke="#f59e0b" stroke-width="2" rx="6"/>
                        <text x="195" y="148" text-anchor="middle" fill="#f59e0b" font-size="12" font-weight="bold">artist = "Queen"</text>
                        <text x="195" y="166" text-anchor="middle" fill="#e2e8f0" font-size="11">song = "Bohemian Rhapsody"</text>
                        <text x="195" y="181" text-anchor="middle" fill="#e2e8f0" font-size="11">song = "Radio Gaga"</text>
                        <text x="195" y="198" text-anchor="middle" fill="#94a3b8" font-size="10">inner loop completes</text>

                        <!-- Beatles -->
                        <rect x="330" y="128" width="230" height="80" fill="#1e293b" stroke="#f59e0b" stroke-width="2" rx="6"/>
                        <text x="445" y="148" text-anchor="middle" fill="#f59e0b" font-size="12" font-weight="bold">artist = "Beatles"</text>
                        <text x="445" y="166" text-anchor="middle" fill="#e2e8f0" font-size="11">song = "Hey Jude"</text>
                        <text x="445" y="181" text-anchor="middle" fill="#e2e8f0" font-size="11">song = "Yesterday"</text>
                        <text x="445" y="198" text-anchor="middle" fill="#94a3b8" font-size="10">inner loop completes</text>

                        <!-- Lennon -->
                        <rect x="580" y="128" width="250" height="80" fill="#1e293b" stroke="#f59e0b" stroke-width="2" rx="6"/>
                        <text x="705" y="148" text-anchor="middle" fill="#f59e0b" font-size="12" font-weight="bold">artist = "Lennon"</text>
                        <text x="705" y="166" text-anchor="middle" fill="#e2e8f0" font-size="11">song = "Imagine"</text>
                        <text x="705" y="181" text-anchor="middle" fill="#e2e8f0" font-size="11">song = "Woman"</text>
                        <text x="705" y="198" text-anchor="middle" fill="#94a3b8" font-size="10">inner loop completes</text>

                        <text x="450" y="250" text-anchor="middle" fill="#f59e0b" font-size="13" font-weight="bold">Total iterations: 3 artists × 2 songs each = 6 iterations</text>

                        <text x="450" y="290" text-anchor="middle" fill="#818cf8" font-size="12">Inner loop runs COMPLETELY for EACH outer iteration</text>
                        <text x="450" y="308" text-anchor="middle" fill="#818cf8" font-size="12">Inner loop resets to the start each time the outer moves to the next item</text>

                        <!-- Advanced tools -->
                        <rect x="30" y="340" width="840" height="125" fill="#1e293b" stroke="#ec4899" stroke-width="2" rx="10"/>
                        <text x="450" y="365" text-anchor="middle" fill="#ec4899" font-size="16" font-weight="bold">🛠️ itertools – Advanced Iteration Tools</text>

                        <text x="60" y="393" fill="#10b981" font-size="12" font-weight="bold">itertools.product(A, B)</text>
                        <text x="280" y="393" fill="#e2e8f0" font-size="11">All combinations (like nested for loops)</text>

                        <text x="60" y="415" fill="#3b82f6" font-size="12" font-weight="bold">itertools.chain(A, B)</text>
                        <text x="280" y="415" fill="#e2e8f0" font-size="11">Flatten multiple iterables into one</text>

                        <text x="60" y="437" fill="#f59e0b" font-size="12" font-weight="bold">itertools.combinations(A, 2)</text>
                        <text x="310" y="437" fill="#e2e8f0" font-size="11">All unique pairs from A</text>

                        <text x="500" y="393" fill="#8b5cf6" font-size="12" font-weight="bold">itertools.permutations(A, 2)</text>
                        <text x="730" y="393" fill="#e2e8f0" font-size="11">All ordered pairs</text>

                        <text x="500" y="415" fill="#ef4444" font-size="12" font-weight="bold">itertools.groupby(data, key)</text>
                        <text x="730" y="415" fill="#e2e8f0" font-size="11">Group consecutive items</text>

                        <text x="500" y="437" fill="#06b6d4" font-size="12" font-weight="bold">itertools.islice(data, n)</text>
                        <text x="730" y="437" fill="#e2e8f0" font-size="11">Slice any iterator</text>
                    </svg>
                </div>

                <div class="step-guide">
                    <h4 style="color:var(--success);margin-bottom:20px;font-size:20px;">
                        🎯 Common Nested Loop Patterns
                    </h4>
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">Matrix / 2D Grid</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# Process a 2D grid
matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]

for row in matrix:
    for value in row:
        print(value, end=" ")
    print()  # New line after each row
# 1 2 3
# 4 5 6
# 7 8 9

# With indices
for i, row in enumerate(matrix):
    for j, val in enumerate(row):
        print(f"[{i}][{j}]={val}", end=" ")</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">All Pairs / Combinations</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# All pairs from two lists
genres = ["Rock", "Jazz"]
decades = ["70s", "80s", "90s"]

for genre in genres:
    for decade in decades:
        print(f"{genre} from {decade}")

# All unique pairs from ONE list
players = ["Alice", "Bob", "Carol"]
for i in range(len(players)):
    for j in range(i + 1, len(players)):
        print(f"{players[i]} vs {players[j]}")</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">Flatten Nested Data</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# Flatten a nested list
nested = [[1, 2], [3, 4], [5, 6]]

flat = []
for sublist in nested:
    for item in sublist:
        flat.append(item)
# flat = [1, 2, 3, 4, 5, 6]

# One-liner with comprehension:
flat = [item for sublist in nested for item in sublist]

# Process nested dictionaries
music_library = {
    "Rock": ["Song A", "Song B"],
    "Jazz": ["Song C"],
}
for genre, songs in music_library.items():
    for song in songs:
        print(f"{genre}: {song}")</pre>
                        </div>
                    </div>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>Performance Warning: Nested Loops Multiply!</h4>
                        <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;font-size:14px;">
# Nested loops MULTIPLY iterations!
# 2 loops: 100 × 100 = 10,000
# 3 loops: 100 × 100 × 100 = 1,000,000
# 4 loops: 100^4 = 100,000,000 (SLOW!)

# ❌ O(n³) – Three nested loops = VERY slow for large n
for i in range(1000):
    for j in range(1000):
        for k in range(1000):
            pass  # 1 BILLION iterations! 😱

# ✅ Look for ways to reduce nesting:
# - Use dict lookups instead of inner loops
# - Use set operations for intersections
# - Use itertools for specific patterns
# - Rethink the algorithm</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# NESTED FOR LOOPS & ADVANCED PATTERNS

print("=" * 65)
print("🔬 NESTED FOR LOOPS & PATTERNS")
print("=" * 65)
print()

# 1. Nested: Artist → Songs
print("1. ARTIST → SONGS:")
library = {
    "Queen": ["Bohemian Rhapsody", "Radio Gaga"],
    "Beatles": ["Hey Jude", "Yesterday"],
    "Lennon": ["Imagine"]
}
total_songs = 0
for artist, songs in library.items():
    print(f"   🎤 {artist}:")
    for song in songs:
        total_songs += 1
        print(f"      🎵 {song}")
print(f"   Total: {total_songs} songs")
print()

# 2. Pattern printing
print("2. NUMBER TRIANGLE:")
for i in range(1, 6):
    line = "   "
    for j in range(1, i + 1):
        line += f"{j} "
    print(line)
print()

# 3. Multiplication table
print("3. MINI MULTIPLICATION TABLE:")
header = "      "
for j in range(1, 5):
    header += f"{j:4}"
print(header)
print("   " + "-" * 20)
for i in range(1, 5):
    row = f"   {i} |"
    for j in range(1, 5):
        row += f"{i*j:4}"
    print(row)
print()

# 4. Flatten nested list
print("4. FLATTEN NESTED LIST:")
nested = [[1, 2, 3], [4, 5], [6, 7, 8, 9]]
flat = [item for sublist in nested for item in sublist]
print(f"   Nested: {nested}")
print(f"   Flat:   {flat}")
print()

# 5. All unique pairs
print("5. ALL UNIQUE PAIRS:")
artists = ["Queen", "Beatles", "Lennon", "Bowie"]
pairs = []
for i in range(len(artists)):
    for j in range(i + 1, len(artists)):
        pair = f"{artists[i]} × {artists[j]}"
        pairs.append(pair)
        print(f"   {pair}")
print(f"   Total pairs: {len(pairs)}")
print()

# 6. Matrix operations
print("6. MATRIX TRANSPOSE:")
matrix = [[1, 2, 3], [4, 5, 6]]
print(f"   Original: {matrix}")
transposed = [[matrix[i][j] for i in range(len(matrix))] for j in range(len(matrix[0]))]
print(f"   Transposed: {transposed}")`,
                explanation: `🔬 <strong>Nested Loops & Advanced Patterns Mastered!</strong><br><br>

<strong>Key Patterns:</strong><br>
• Matrix/grid traversal<br>
• All pairs and combinations<br>
• Flatten nested data<br>
• Pattern printing<br><br>

<strong>Performance Rule:</strong><br>
Nested loops MULTIPLY! 100 × 100 = 10,000<br><br>

<strong>Aria's Tip:</strong><br>
"Nested loops for playlists of playlists!" 🎵`
            }
        },

        // ─── SECTION 6: PITFALLS & BEST PRACTICES ────────────────
        {
            id: "for-pitfalls-best-practices",
            title: "🎯 Common Pitfalls & Best Practices",
            content: `
                <h3>🎯 For Loop Pitfalls & Pythonic Best Practices</h3>
                <p style="font-size:18px;line-height:1.9;font-weight:500;">
                    Even though for loops are safer than while loops, there are still
                    common mistakes. Learn them and write clean, Pythonic code!
                </p>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>Top 10 For Loop Mistakes</h4>
                        <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;font-size:14px;">
# 1. Using index when you don't need it
# ❌ Unpythonic!
for i in range(len(songs)):
    print(songs[i])
# ✅ Direct iteration!
for song in songs:
    print(song)

# 2. Modifying list while iterating
# ❌ Skips items!
for item in my_list:
    if condition:
        my_list.remove(item)
# ✅ Use comprehension or copy
my_list = [item for item in my_list if not condition]

# 3. range() off-by-one
for i in range(10):   # 0-9, NOT 0-10!
for i in range(1, 10): # 1-9, NOT 1-10!

# 4. Unused loop variable (use _)
# ❌ Confusing
for i in range(5):
    print("Hello")
# ✅ Convention for unused variable
for _ in range(5):
    print("Hello")

# 5. Not using enumerate when needing index
# ❌ Manual counter
i = 0
for song in songs:
    print(f"{i}: {song}")
    i += 1
# ✅ Use enumerate!
for i, song in enumerate(songs):
    print(f"{i}: {song}")

# 6. Not using zip for parallel lists
# ❌ Index-based
for i in range(len(names)):
    print(f"{names[i]}: {scores[i]}")
# ✅ Use zip!
for name, score in zip(names, scores):
    print(f"{name}: {score}")

# 7. Building string with += in loop
# ❌ SLOW for large data (creates new string each time!)
result = ""
for word in words:
    result += word + " "
# ✅ Use join!
result = " ".join(words)

# 8. Nested loop when dict lookup works
# ❌ O(n²) – slow!
for item in list_a:
    for other in list_b:
        if item == other:
            process(item)
# ✅ O(n) – fast!
set_b = set(list_b)
for item in list_a:
    if item in set_b:
        process(item)

# 9. Forgetting to unpack tuples
# ❌ Accessing by index
for pair in [(1,"a"), (2,"b")]:
    print(pair[0], pair[1])
# ✅ Tuple unpacking!
for num, letter in [(1,"a"), (2,"b")]:
    print(num, letter)

# 10. Using for loop when comprehension is cleaner
# ❌ Verbose
squares = []
for x in range(10):
    squares.append(x**2)
# ✅ Comprehension!
squares = [x**2 for x in range(10)]</pre>
                    </div>
                </div>

                <div class="visual-container">
                    <h4>🧠 For Loop Memory & Performance</h4>
                    <svg viewBox="0 0 900 350" style="max-width:100%;height:auto;">
                        <rect width="900" height="350" fill="#0f172a"/>
                        <text x="450" y="34" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">For Loop Memory &amp; Performance Guide</text>

                        <!-- range memory -->
                        <rect x="30" y="55" width="410" height="130" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="235" y="83" text-anchor="middle" fill="#10b981" font-size="15" font-weight="bold">✅ range() is Memory Efficient</text>
                        <text x="50" y="110" fill="#e2e8f0" font-size="12">range(1000000) does NOT create a list of 1M numbers!</text>
                        <text x="50" y="130" fill="#e2e8f0" font-size="12">It generates numbers ONE AT A TIME on demand.</text>
                        <text x="50" y="155" fill="#f59e0b" font-size="12" font-weight="bold">Memory: O(1) — constant, regardless of size!</text>
                        <text x="50" y="175" fill="#94a3b8" font-size="11">list(range(1000000)) DOES create the full list (bad!)</text>

                        <!-- string concat performance -->
                        <rect x="460" y="55" width="410" height="130" fill="#1e293b" stroke="#ef4444" stroke-width="3" rx="10"/>
                        <text x="665" y="83" text-anchor="middle" fill="#ef4444" font-size="15" font-weight="bold">❌ String += in Loop is SLOW</text>
                        <text x="480" y="110" fill="#e2e8f0" font-size="12">result += word creates a NEW string each time.</text>
                        <text x="480" y="130" fill="#e2e8f0" font-size="12">For 10,000 words: ~50M character copies!</text>
                        <text x="480" y="155" fill="#10b981" font-size="12" font-weight="bold">✅ Use " ".join(words) instead!</text>
                        <text x="480" y="175" fill="#94a3b8" font-size="11">join() is O(n), += is O(n²) — huge difference!</text>

                        <!-- Iterator protocol -->
                        <rect x="30" y="200" width="840" height="135" fill="#1e293b" stroke="#818cf8" stroke-width="2" rx="10"/>
                        <text x="450" y="228" text-anchor="middle" fill="#818cf8" font-size="16" font-weight="bold">🔧 How For Loops Really Work (Iterator Protocol)</text>

                        <text x="60" y="255" fill="#e2e8f0" font-size="12" font-family="monospace">1. Python calls iter(iterable) → gets an iterator object</text>
                        <text x="60" y="278" fill="#e2e8f0" font-size="12" font-family="monospace">2. Each iteration calls next(iterator) → gets next value</text>
                        <text x="60" y="301" fill="#e2e8f0" font-size="12" font-family="monospace">3. When no more items → StopIteration raised → loop ends</text>

                        <text x="60" y="325" fill="#f59e0b" font-size="12" font-weight="bold">This is why you can iterate over files, generators, custom objects — anything with __iter__!</text>
                    </svg>
                </div>

                <div class="info-box">
                    <div class="box-icon">✅</div>
                    <div class="box-content">
                        <h4>Pythonic For Loop Best Practices</h4>
                        <pre style="background:#000;color:#0f0;padding:14px;border-radius:8px;font-size:14px;">
# 1. Iterate directly, not with indices
for song in playlist:          # ✅ Pythonic
for i in range(len(playlist)): # ❌ Avoid unless index needed

# 2. Use enumerate for index + value
for i, song in enumerate(playlist):

# 3. Use zip for parallel lists
for name, score in zip(names, scores):

# 4. Use _ for unused variable
for _ in range(10):
    print("Repeat!")

# 5. Use comprehensions for creating lists
evens = [x for x in range(20) if x % 2 == 0]

# 6. Use .join() for string building
result = ", ".join(song_list)

# 7. Use reversed() to loop backwards
for item in reversed(my_list):
    print(item)

# 8. Use sorted() to loop in order
for song in sorted(playlist):
    print(song)

# 9. Unpack tuples in loops
for x, y, z in coordinates:
    print(f"({x}, {y}, {z}")

# 10. Use dict.items() not dict.keys() + lookup
for key, value in my_dict.items():  # ✅ One lookup
    print(f"{key}: {value}")</pre>
                    </div>
                </div>

                <div class="tip-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4>Aria's Golden Rules for For Loops</h4>
                        <p style="font-size:15px;line-height:1.8;">
                            <strong>1. Iterate directly:</strong> <code>for item in list</code>, never <code>for i in range(len(list))</code> unless you truly need the index<br>
                            <strong>2. Use the right tool:</strong> <code>enumerate</code> for indices, <code>zip</code> for parallel, <code>reversed</code> for backwards<br>
                            <strong>3. Comprehend simply:</strong> List comprehensions for simple transforms, regular loops for complex logic<br>
                            <strong>4. Never modify:</strong> Don't change the collection you're iterating over<br>
                            <strong>5. Join strings:</strong> <code>" ".join(list)</code> not <code>+=</code> in a loop<br>
                            <strong>6. Set for lookup:</strong> Convert to set before checking membership in a loop<br>
                            <strong>7. Name variables well:</strong> <code>for song in songs</code> not <code>for s in x</code><br>
                            <strong>8. Use _ for throwaway:</strong> Signal that the variable isn't used
                        </p>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# BEST PRACTICES – CLEAN PYTHONIC FOR LOOPS

print("=" * 65)
print("🎯 PYTHONIC FOR LOOP BEST PRACTICES")
print("=" * 65)
print()

songs = ["Bohemian Rhapsody", "Imagine", "Hey Jude", "Yesterday", "Let It Be"]
ratings = [5, 4, 5, 4, 3]
artists = ["Queen", "Lennon", "Beatles", "Beatles", "Beatles"]

# 1. Direct iteration
print("1. DIRECT ITERATION (not range(len(...))):")
for song in songs:
    print(f"   🎵 {song}")
print()

# 2. enumerate for index
print("2. ENUMERATE FOR INDEX:")
for i, song in enumerate(songs, 1):
    print(f"   #{i}: {song}")
print()

# 3. zip for parallel
print("3. ZIP FOR PARALLEL:")
for song, rating, artist in zip(songs, ratings, artists):
    stars = "⭐" * rating
    print(f"   {artist} - {song}: {stars}")
print()

# 4. _ for unused
print("4. UNDERSCORE FOR UNUSED:")
print("   Repeating 3 times:")
for _ in range(3):
    print("   🎵 Playing intro jingle...")
print()

# 5. Comprehension for creating lists
print("5. COMPREHENSION:")
long_songs = [s for s in songs if len(s) > 8]
print(f"   Long titles (>8 chars): {long_songs}")
print()

# 6. String join
print("6. STRING JOIN (not +=):")
result = " | ".join(songs)
print(f"   {result}")
print()

# 7. reversed and sorted
print("7. REVERSED AND SORTED:")
print("   Reversed:")
for song in reversed(songs):
    print(f"     ↩️ {song}")
print("   Sorted:")
for song in sorted(songs):
    print(f"     📝 {song}")
print()

# 8. Dict.items() for key-value
print("8. DICT.ITEMS():")
song_ratings = dict(zip(songs, ratings))
for song, rating in song_ratings.items():
    print(f"   {song}: {'⭐' * rating}")`,
                explanation: `🎯 <strong>Best Practices Mastered!</strong><br><br>

<strong>Key Takeaways:</strong><br>
• Iterate directly, not with indices<br>
• enumerate for index + value<br>
• zip for parallel iteration<br>
• _ for unused variables<br>
• Comprehensions for list creation<br>
• join() for string building<br><br>

<strong>Performance Tips:</strong><br>
• range() is O(1) memory<br>
• join() is O(n), += is O(n²)<br>
• Set lookups in loops are O(1)<br><br>

<strong>Aria's Wisdom:</strong><br>
"Write for loops that read like English!" 🎵`
            }
        },

    ], // end sections

    practiceExercises: [
        {
            id: "fex1", difficulty: "Easy",
            title: "Exercise 1: Print a List",
            description: "Use a for loop to print each item in a list",
            starterCode: `# Print each fruit in the list
fruits = ["apple", "banana", "cherry", "date", "elderberry"]

# Your code here
`,
            solution: `fruits = ["apple", "banana", "cherry", "date", "elderberry"]

print("🍎 Fruit List:")
for fruit in fruits:
    print(f"  - {fruit}")

print(f"Total: \${len(fruits)} fruits")`,
            explanation: "The most basic for loop! Iterate directly over the list — no index needed."
        },
        {
            id: "fex2", difficulty: "Easy",
            title: "Exercise 2: range() Basics",
            description: "Print numbers 1 to 10 using range()",
            starterCode: `# Print numbers 1 to 10 using range()

# Your code here
`,
            solution: `print("Numbers 1 to 10:")
for i in range(1, 11):  # 11 is excluded!
    print(f"  \${i}", end="")
print()

print()
print("Even numbers 2 to 20:")
for i in range(2, 21, 2):
    print(f"  \${i}", end="")
print()

print()
print("Countdown 10 to 1:")
for i in range(10, 0, -1):
    print(f"  \${i}", end="")
print()
print("  🚀 Liftoff!")`,
            explanation: "range(start, stop, step) — remember stop is EXCLUDED! range(1, 11) gives 1-10."
        },
        {
            id: "fex3", difficulty: "Easy",
            title: "Exercise 3: Sum a List",
            description: "Calculate the sum of a list of numbers using a for loop",
            starterCode: `# Calculate the sum of all numbers
numbers = [10, 25, 30, 45, 50, 15, 20]

# Your code here (don't use built-in sum())
`,
            solution: `numbers = [10, 25, 30, 45, 50, 15, 20]
total = 0

for num in numbers:
    total += num

print(f"Numbers: \${numbers}")
print(f"Sum: \${total}")
print(f"Verify with sum(): \${sum(numbers)}")`,
            explanation: "The accumulator pattern! Initialize total before the loop, add each item inside."
        },
        {
            id: "fex4", difficulty: "Easy",
            title: "Exercise 4: Iterate Over a String",
            description: "Count vowels in a string using a for loop",
            starterCode: `# Count the vowels in this string
text = "Aria loves building music apps"

# Your code here
`,
            solution: `text = "Aria loves building music apps"
vowels = "aeiouAEIOU"
vowel_count = 0

for char in text:
    if char in vowels:
        vowel_count += 1

print(f"Text: '{text}'")
print(f"Vowel count: \${vowel_count}")

# Bonus: count each vowel
for v in "aeiou":
    count = text.lower().count(v)
    if count > 0:
        print(f"  '{v}': \${count}")`,
            explanation: "Strings are iterable! Each iteration gives one character. Check membership with 'in'."
        },
        {
            id: "fex5", difficulty: "Easy",
            title: "Exercise 5: enumerate()",
            description: "Print playlist with track numbers using enumerate",
            starterCode: `# Print each song with its track number (starting from 1)
playlist = ["Bohemian Rhapsody", "Imagine", "Hey Jude", "Yesterday", "Let It Be"]

# Use enumerate()
`,
            solution: `playlist = ["Bohemian Rhapsody", "Imagine", "Hey Jude", "Yesterday", "Let It Be"]

print("🎵 Aria's Playlist:")
for track_num, song in enumerate(playlist, start=1):
    print(f"  Track \${track_num}: {song}")

print(f"  Total tracks: \${len(playlist)}")`,
            explanation: "enumerate(list, start=1) gives you both the index and the value. Much cleaner than a manual counter!"
        },
        {
            id: "fex6", difficulty: "Easy",
            title: "Exercise 6: zip() Two Lists",
            description: "Pair artists with their songs using zip",
            starterCode: `# Pair each artist with their song
artists = ["Queen", "John Lennon", "Beatles", "Bowie"]
songs = ["Bohemian Rhapsody", "Imagine", "Hey Jude", "Space Oddity"]

# Use zip()
`,
            solution: `artists = ["Queen", "John Lennon", "Beatles", "Bowie"]
songs = ["Bohemian Rhapsody", "Imagine", "Hey Jude", "Space Oddity"]

print("🎤 Artist → Song:")
for artist, song in zip(artists, songs):
    print(f"  {artist} → {song}")

# Bonus: Create a dictionary from two lists
song_dict = dict(zip(artists, songs))
print(f"  As dict: \${song_dict}")`,
            explanation: "zip() pairs items at the same index from multiple lists. Perfect for parallel iteration!"
        },
        {
            id: "fex7", difficulty: "Medium",
            title: "Exercise 7: Dictionary Iteration",
            description: "Iterate over a dictionary's keys, values, and items",
            starterCode: `# Iterate over this music library dictionary
library = {
    "Bohemian Rhapsody": {"artist": "Queen", "year": 1975, "rating": 5},
    "Imagine": {"artist": "John Lennon", "year": 1971, "rating": 5},
    "Hey Jude": {"artist": "Beatles", "year": 1968, "rating": 4}
}

# Print each song's details
`,
            solution: `library = {
    "Bohemian Rhapsody": {"artist": "Queen", "year": 1975, "rating": 5},
    "Imagine": {"artist": "John Lennon", "year": 1971, "rating": 5},
    "Hey Jude": {"artist": "Beatles", "year": 1968, "rating": 4}
}

print("🎵 Music Library:")
for song, details in library.items():
    stars = "⭐" * details["rating"]
    print(f"  {song}")
    print(f"    Artist: \${details['artist']}")
    print(f"    Year:   \${details['year']}")
    print(f"    Rating: {stars}")
    print()

# Summary stats
years = [d["year"] for d in library.values()]
avg_rating = sum(d["rating"] for d in library.values()) / len(library)
print(f"  Oldest: \${min(years)}, Newest: \${max(years)}")
print(f"  Average rating: \${avg_rating:.1f} ⭐")`,
            explanation: "Use .items() for key-value pairs, .values() for values only, .keys() for keys only."
        },
        {
            id: "fex8", difficulty: "Medium",
            title: "Exercise 8: Find Min and Max",
            description: "Find the minimum and maximum without built-in functions",
            starterCode: `# Find min and max WITHOUT using min() or max()
temperatures = [72, 65, 80, 55, 90, 68, 75, 82, 60, 95]

# Your code here
`,
            solution: `temperatures = [72, 65, 80, 55, 90, 68, 75, 82, 60, 95]

min_temp = temperatures[0]
max_temp = temperatures[0]
min_idx = 0
max_idx = 0

for i, temp in enumerate(temperatures):
    if temp < min_temp:
        min_temp = temp
        min_idx = i
    if temp > max_temp:
        max_temp = temp
        max_idx = i

print(f"Temperatures: \${temperatures}")
print(f"Min: \${min_temp}° (index \${min_idx})")
print(f"Max: \${max_temp}° (index \${max_idx})")
print(f"Range: \${max_temp - min_temp}°")
print(f"Verify: min=\${min(temperatures)}, max=\${max(temperatures)}")`,
            explanation: "Classic min/max search: start with the first element, update if you find smaller/larger."
        },
        {
            id: "fex9", difficulty: "Medium",
            title: "Exercise 9: List Comprehension Basics",
            description: "Create lists using comprehensions",
            starterCode: `# Create these using list comprehensions:
# 1. Squares of 1-10
# 2. Even numbers from 1-20
# 3. Uppercase versions of words longer than 3 letters

words = ["hi", "python", "is", "awesome", "and", "fun"]
`,
            solution: `words = ["hi", "python", "is", "awesome", "and", "fun"]

# 1. Squares
squares = [x**2 for x in range(1, 11)]
print(f"Squares: \${squares}")

# 2. Even numbers
evens = [x for x in range(1, 21) if x % 2 == 0]
print(f"Evens: \${evens}")

# 3. Long words uppercase
long_upper = [w.upper() for w in words if len(w) > 3]
print(f"Words: \${words}")
print(f"Long + Upper: \${long_upper}")

# Bonus: Dict comprehension
word_lengths = {w: len(w) for w in words}
print(f"Word lengths: \${word_lengths}")`,
            explanation: "List comprehensions: [expression for variable in iterable if condition]. Clean and Pythonic!"
        },
        {
            id: "fex10", difficulty: "Medium",
            title: "Exercise 10: Nested For – Multiplication Table",
            description: "Generate a multiplication table using nested for loops",
            starterCode: `# Print a 5x5 multiplication table

# Your code here
`,
            solution: `size = 5

# Header
header = "     "
for j in range(1, size + 1):
    header += f"\${j:5}"
print(header)
print("   " + "-" * (size * 5 + 2))

# Table body
for i in range(1, size + 1):
    row = f"\${i:2} |"
    for j in range(1, size + 1):
        row += f"\${i * j:5}"
    print(row)

print()
print("As a 2D list:")
table = [[i * j for j in range(1, size + 1)] for i in range(1, size + 1)]
for row in table:
    print(f"  \${row}")`,
            explanation: "Nested for loops create 2D patterns. Outer = rows, inner = columns."
        },
        {
            id: "fex11", difficulty: "Medium",
            title: "Exercise 11: for...else Search",
            description: "Search for a song and handle not-found case",
            starterCode: `# Search for a song in the playlist using for...else
playlist = ["Rock Anthem", "Jazz Night", "Pop Hit", "Classical Dawn"]
search_for = "Blues Evening"

# Use for...else
`,
            solution: `playlist = ["Rock Anthem", "Jazz Night", "Pop Hit", "Classical Dawn"]
targets = ["Jazz Night", "Blues Evening"]

for target in targets:
    print(f"Searching for '{target}':")
    for i, song in enumerate(playlist):
        if song == target:
            print(f"  ✅ Found at position \${i}!")
            break
    else:
        print(f"  ❌ Not found in playlist")
    print()`,
            explanation: "for...else: the else block runs ONLY if the loop completed without break. Perfect for search!"
        },
        {
            id: "fex12", difficulty: "Medium",
            title: "Exercise 12: Flatten and Process",
            description: "Flatten nested playlists and count total duration",
            starterCode: `# Flatten nested playlists and calculate total duration
playlists = {
    "Morning": [("Song A", 3.5), ("Song B", 4.2)],
    "Evening": [("Song C", 5.1), ("Song D", 3.8), ("Song E", 4.0)],
    "Workout": [("Song F", 3.2), ("Song G", 4.5)]
}

# Flatten all songs and calculate stats
`,
            solution: `playlists = {
    "Morning": [("Song A", 3.5), ("Song B", 4.2)],
    "Evening": [("Song C", 5.1), ("Song D", 3.8), ("Song E", 4.0)],
    "Workout": [("Song F", 3.2), ("Song G", 4.5)]
}

all_songs = []
total_duration = 0
longest_song = ("", 0)

for playlist_name, songs in playlists.items():
    playlist_duration = 0
    print(f"📂 \${playlist_name}:")
    for song, duration in songs:
        all_songs.append(song)
        total_duration += duration
        playlist_duration += duration
        if duration > longest_song[1]:
            longest_song = (song, duration)
        print(f"   🎵 {song} ({duration} min)")
    print(f"   ⏱️ Playlist duration: \${playlist_duration:.1f} min")
    print()

print(f"📊 Total songs: \${len(all_songs)}")
print(f"📊 Total duration: \${total_duration:.1f} min")
print(f"📊 Longest: {longest_song[0]} ({longest_song[1]} min)")`,
            explanation: "Nested for loops to traverse dict of lists of tuples. Accumulate stats as you go!"
        },
        {
            id: "fex13", difficulty: "Medium",
            title: "Exercise 13: Pattern with Nested Loops",
            description: "Print a diamond pattern using nested for loops",
            starterCode: `# Print a diamond pattern of size 5
# Like:
#     *
#    ***
#   *****
#    ***
#     *
size = 5

# Your code here
`,
            solution: `size = 5

print("Diamond Pattern:")
# Top half (including middle)
for i in range(size):
    spaces = " " * (size - 1 - i)
    stars = "⭐" * (2 * i + 1)
    print(f"  {spaces}{stars}")

# Bottom half
for i in range(size - 2, -1, -1):
    spaces = " " * (size - 1 - i)
    stars = "⭐" * (2 * i + 1)
    print(f"  {spaces}{stars}")`,
            explanation: "Pattern printing uses nested loops and math to calculate spaces and symbols per row."
        },
        {
            id: "fex14", difficulty: "Hard",
            title: "Exercise 14: Frequency Counter",
            description: "Count word frequency in text",
            starterCode: `# Count how often each word appears
text = "the cat sat on the mat the cat ate the food on the mat"

# Build a frequency counter
`,
            solution: `text = "the cat sat on the mat the cat ate the food on the mat"

words = text.split()
freq = {}

for word in words:
    if word in freq:
        freq[word] += 1
    else:
        freq[word] = 1

print(f"Text: '{text}'")
print(f"Total words: \${len(words)}")
print(f"Unique words: \${len(freq)}")
print()

print("Word frequencies (sorted by count):")
for word, count in sorted(freq.items(), key=lambda x: x[1], reverse=True):
    bar = "█" * count
    print(f"  {word:8} : \${count:2} {bar}")

# Bonus: one-liner with dict comprehension
freq2 = {w: words.count(w) for w in set(words)}
print(f"  Verify: \${freq2}")`,
            explanation: "Build a frequency dict: for each word, increment its count. Sort by count for ranking!"
        },
        {
            id: "fex15", difficulty: "Hard",
            title: "Exercise 15: Matrix Operations",
            description: "Implement matrix transpose and multiplication",
            starterCode: `# Matrix operations using nested for loops
matrix_a = [[1, 2, 3], [4, 5, 6]]
matrix_b = [[7, 8], [9, 10], [11, 12]]

# 1. Transpose matrix_a
# 2. Multiply matrix_a × matrix_b
`,
            solution: `matrix_a = [[1, 2, 3], [4, 5, 6]]
matrix_b = [[7, 8], [9, 10], [11, 12]]

print("Matrix A:")
for row in matrix_a:
    print(f"  \${row}")

# Transpose
rows_a = len(matrix_a)
cols_a = len(matrix_a[0])
transposed = [[0] * rows_a for _ in range(cols_a)]

for i in range(rows_a):
    for j in range(cols_a):
        transposed[j][i] = matrix_a[i][j]

print("Transposed A:")
for row in transposed:
    print(f"  \${row}")

# Multiplication (A: 2×3, B: 3×2 → Result: 2×2)
rows_a = len(matrix_a)
cols_b = len(matrix_b[0])
cols_a = len(matrix_a[0])

result = [[0] * cols_b for _ in range(rows_a)]

for i in range(rows_a):
    for j in range(cols_b):
        for k in range(cols_a):
            result[i][j] += matrix_a[i][k] * matrix_b[k][j]

print("A × B:")
for row in result:
    print(f"  \${row}")`,
            explanation: "Matrix ops use nested loops: transpose swaps [i][j]→[j][i], multiply uses triple nested loop."
        },
        {
            id: "fex16", difficulty: "Hard",
            title: "Exercise 16: Group Anagrams",
            description: "Group words that are anagrams of each other",
            starterCode: `# Group anagrams together
words = ["eat", "tea", "tan", "ate", "nat", "bat", "tab"]

# Group them: eat/tea/ate, tan/nat, bat/tab
`,
            solution: `words = ["eat", "tea", "tan", "ate", "nat", "bat", "tab"]

groups = {}
for word in words:
    key = "".join(sorted(word))
    if key not in groups:
        groups[key] = []
    groups[key].append(word)

print(f"Words: \${words}")
print()
print("Anagram Groups:")
for key, group in groups.items():
    print(f"  Sorted key '{key}': \${group}")
print()
print(f"Total groups: \${len(groups)}")`,
            explanation: "Sorting each word's letters creates a unique key for anagrams. Group by sorted key!"
        },
        {
            id: "fex17", difficulty: "Hard",
            title: "Exercise 17: Playlist Shuffler & Stats",
            description: "Build a playlist statistics engine",
            starterCode: `# Build a playlist statistics engine
songs = [
    {"title": "Song A", "artist": "Queen", "duration": 5.5, "plays": 120},
    {"title": "Song B", "artist": "Beatles", "duration": 3.2, "plays": 85},
    {"title": "Song C", "artist": "Queen", "duration": 4.1, "plays": 200},
    {"title": "Song D", "artist": "Lennon", "duration": 3.8, "plays": 150},
    {"title": "Song E", "artist": "Beatles", "duration": 4.5, "plays": 95},
    {"title": "Song F", "artist": "Queen", "duration": 6.0, "plays": 180}
]

# Calculate: plays per artist, average duration, most played
`,
            solution: `songs = [
    {"title": "Song A", "artist": "Queen", "duration": 5.5, "plays": 120},
    {"title": "Song B", "artist": "Beatles", "duration": 3.2, "plays": 85},
    {"title": "Song C", "artist": "Queen", "duration": 4.1, "plays": 200},
    {"title": "Song D", "artist": "Lennon", "duration": 3.8, "plays": 150},
    {"title": "Song E", "artist": "Beatles", "duration": 4.5, "plays": 95},
    {"title": "Song F", "artist": "Queen", "duration": 6.0, "plays": 180}
]

# Plays per artist
artist_stats = {}
for song in songs:
    artist = song["artist"]
    if artist not in artist_stats:
        artist_stats[artist] = {"plays": 0, "songs": 0, "duration": 0}
    artist_stats[artist]["plays"] += song["plays"]
    artist_stats[artist]["songs"] += 1
    artist_stats[artist]["duration"] += song["duration"]

print("📊 PLAYLIST STATISTICS:")
print()

# Most played song
most_played = max(songs, key=lambda s: s["plays"])
print(f"🏆 Most played: {most_played['title']} ({most_played['plays']} plays)")

# Average duration
avg_dur = sum(s["duration"] for s in songs) / len(songs)
print(f"⏱️ Average duration: \${avg_dur:.1f} min")
print()

# Per-artist stats
print("🎤 Per-Artist Stats:")
for artist, stats in sorted(artist_stats.items(), key=lambda x: x[1]["plays"], reverse=True):
    avg = stats["duration"] / stats["songs"]
    print(f"  {artist}: \${stats['songs']} songs, \${stats['plays']} plays, avg \${avg:.1f} min")`,
            explanation: "Real data analysis: iterate, accumulate into dicts, then sort and report. Data engineering basics!"
        },
        {
            id: "fex18", difficulty: "Hard",
            title: "Exercise 18: Caesar Cipher",
            description: "Encrypt and decrypt text using Caesar cipher",
            starterCode: `# Caesar cipher: shift each letter by a fixed amount
# 'abc' with shift 3 → 'def'
message = "Hello World"
shift = 3

# Encrypt and decrypt
`,
            solution: `message = "Hello World"
shift = 3

def caesar_encrypt(text, shift):
    result = ""
    for char in text:
        if char.isalpha():
            base = ord('A') if char.isupper() else ord('a')
            shifted = (ord(char) - base + shift) % 26 + base
            result += chr(shifted)
        else:
            result += char
    return result

def caesar_decrypt(text, shift):
    return caesar_encrypt(text, -shift)

encrypted = caesar_encrypt(message, shift)
decrypted = caesar_decrypt(encrypted, shift)

print(f"Original:  {message}")
print(f"Encrypted: {encrypted}")
print(f"Decrypted: {decrypted}")
print()

# Brute force all shifts
print("All possible decryptions:")
for s in range(1, 6):
    print(f"  Shift \${s}: {caesar_encrypt(message, s)}")`,
            explanation: "Caesar cipher: for each character, shift it in the alphabet. Use modulo for wrap-around!"
        },
        {
            id: "fex19", difficulty: "Hard",
            title: "Exercise 19: Sieve of Eratosthenes",
            description: "Find all prime numbers up to n using the Sieve algorithm",
            starterCode: `# Sieve of Eratosthenes – find all primes up to n
n = 50

# Implement the sieve
`,
            solution: `n = 50

# Create boolean array: True means potentially prime
is_prime = [True] * (n + 1)
is_prime[0] = is_prime[1] = False

# Sieve: mark multiples as not prime
for i in range(2, int(n**0.5) + 1):
    if is_prime[i]:
        for j in range(i*i, n + 1, i):
            is_prime[j] = False

# Collect primes
primes = [i for i, prime in enumerate(is_prime) if prime]

print(f"Primes up to \${n}:")
print(f"  \${primes}")
print(f"  Count: \${len(primes)}")
print()

# Show the sieve process
print("Sieve visualization (first 50):")
for i in range(n + 1):
    if i < 2:
        continue
    status = "✅" if is_prime[i] else "❌"
    if is_prime[i]:
        print(f"  \${i:3}", end="")
print()`,
            explanation: "Sieve of Eratosthenes: for each prime, mark all its multiples as non-prime. Elegant nested for loop!"
        },
        {
            id: "fex20", difficulty: "Hard",
            title: "Exercise 20: Complete Playlist Engine",
            description: "Build Aria's complete playlist engine with all for loop techniques",
            starterCode: `# Build Aria's complete playlist engine
import random

songs = [
    {"title": "Bohemian Rhapsody", "artist": "Queen", "genre": "Rock", "duration": 5.55, "rating": 5},
    {"title": "Imagine", "artist": "Lennon", "genre": "Pop", "duration": 3.03, "rating": 5},
    {"title": "Hey Jude", "artist": "Beatles", "genre": "Rock", "duration": 7.11, "rating": 4},
    {"title": "Yesterday", "artist": "Beatles", "genre": "Pop", "duration": 2.05, "rating": 4},
    {"title": "Space Oddity", "artist": "Bowie", "genre": "Rock", "duration": 5.16, "rating": 5},
    {"title": "Let It Be", "artist": "Beatles", "genre": "Pop", "duration": 4.03, "rating": 3},
    {"title": "Under Pressure", "artist": "Queen", "genre": "Rock", "duration": 4.08, "rating": 5},
    {"title": "Starman", "artist": "Bowie", "genre": "Rock", "duration": 4.10, "rating": 4}
]

# Build the complete engine
`,
            solution: `import random

songs = [
    {"title": "Bohemian Rhapsody", "artist": "Queen", "genre": "Rock", "duration": 5.55, "rating": 5},
    {"title": "Imagine", "artist": "Lennon", "genre": "Pop", "duration": 3.03, "rating": 5},
    {"title": "Hey Jude", "artist": "Beatles", "genre": "Rock", "duration": 7.11, "rating": 4},
    {"title": "Yesterday", "artist": "Beatles", "genre": "Pop", "duration": 2.05, "rating": 4},
    {"title": "Space Oddity", "artist": "Bowie", "genre": "Rock", "duration": 5.16, "rating": 5},
    {"title": "Let It Be", "artist": "Beatles", "genre": "Pop", "duration": 4.03, "rating": 3},
    {"title": "Under Pressure", "artist": "Queen", "genre": "Rock", "duration": 4.08, "rating": 5},
    {"title": "Starman", "artist": "Bowie", "genre": "Rock", "duration": 4.10, "rating": 4}
]

print("🎵 ARIA'S PLAYLIST ENGINE")
print("=" * 55)
print()

# 1. Filter: 5-star songs
top_rated = [s for s in songs if s["rating"] == 5]
print("⭐ Top Rated (5 stars):")
for song in top_rated:
    print(f"   {song['title']} by {song['artist']}")
print()

# 2. Group by genre
genres = {}
for song in songs:
    genre = song["genre"]
    if genre not in genres:
        genres[genre] = []
    genres[genre].append(song)

print("📂 By Genre:")
for genre, genre_songs in genres.items():
    total_dur = sum(s["duration"] for s in genre_songs)
    print(f"   {genre} ({len(genre_songs)} songs, {total_dur:.1f} min):")
    for s in genre_songs:
        print(f"      🎵 {s['title']}")
print()

# 3. Artist statistics
artist_data = {}
for song in songs:
    a = song["artist"]
    if a not in artist_data:
        artist_data[a] = []
    artist_data[a].append(song)

print("🎤 Artist Stats:")
for artist, tracks in sorted(artist_data.items()):
    avg_rating = sum(t["rating"] for t in tracks) / len(tracks)
    total_mins = sum(t["duration"] for t in tracks)
    print(f"   {artist}: \${len(tracks)} songs, avg \${avg_rating:.1f}⭐, \${total_mins:.1f} min")
print()

# 4. Playlist: Top songs sorted by rating then duration
print("🏆 Smart Playlist (by rating, then duration):")
smart = sorted(songs, key=lambda s: (-s["rating"], -s["duration"]))
for i, song in enumerate(smart, 1):
    stars = "⭐" * song["rating"]
    print(f"   \${i}. {song['title']} ({song['duration']} min) {stars}")
print()

# 5. Total listening time
total = sum(s["duration"] for s in songs)
print(f"📊 Total: \${len(songs)} songs, \${total:.1f} minutes")`,
            explanation: "Complete engine combining: comprehensions, dict grouping, nested iteration, sorting, enumerate, and statistics!"
        }
    ],

    summary: `
        <h3>🎉 Congratulations! You've Mastered Python For Loops!</h3>
        <div class="info-box">
            <div class="box-icon">🏆</div>
            <div class="box-content">
                <h4>What You've Learned</h4>
                <p style="font-size:15px;line-height:1.8;">
                    <strong>1. For Loop Basics:</strong> Syntax, iteration over any iterable, memory behavior<br>
                    <strong>2. All Iterables:</strong> range(), lists, strings, tuples, dicts, enumerate(), zip()<br>
                    <strong>3. Loop Control:</strong> break, continue, and the for...else pattern<br>
                    <strong>4. List Comprehensions:</strong> Transform, filter, nested, dict/set/generator comprehensions<br>
                    <strong>5. Nested Loops:</strong> Grids, matrices, combinations, flatten patterns<br>
                    <strong>6. Best Practices:</strong> Pythonic iteration, performance, common pitfalls<br>
                    <strong>7. Iterator Protocol:</strong> How for loops really work under the hood
                </p>
            </div>
        </div>

        <div class="tip-box">
            <div class="box-icon">🎵</div>
            <div class="box-content">
                <h4>Aria's Final Wisdom</h4>
                <p style="font-size:16px;line-height:1.9;">
                    "For loops are the backbone of my playlist engine! Every time I need to
                    process songs, calculate stats, group by artist, or build smart playlists —
                    it's all for loops. They're safe, clean, and Pythonic. Master them and
                    you can process ANY collection of data!"
                </p>
                <p style="font-size:15px;margin-top:15px;">
                    <strong>Remember:</strong><br>
                    • Iterate directly: <code>for item in list</code> not <code>for i in range(len(list))</code><br>
                    • Use <code>enumerate()</code> when you need the index<br>
                    • Use <code>zip()</code> for parallel iteration<br>
                    • Use comprehensions for creating new lists<br>
                    • Never modify a list while iterating over it<br>
                    • Use <code>" ".join()</code> instead of <code>+=</code> in loops<br>
                    • For loops can't cause infinite loops — they're inherently safe!
                </p>
            </div>
        </div>

        <div class="visual-container">
            <h4>🚀 Next Steps</h4>
            <p style="font-size:16px;line-height:1.9;">
                Now that you've mastered for loops, you're ready for:<br><br>
                <strong>• Functions</strong> — Reusable code blocks<br>
                <strong>• Error Handling</strong> — try/except for robust programs<br>
                <strong>• File I/O</strong> — Read and write files with for loops<br>
                <strong>• Classes &amp; OOP</strong> — Build custom iterables
            </p>
        </div>
    `
};