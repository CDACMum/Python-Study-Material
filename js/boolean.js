// ⚡⚡⚡ PYTHON BOOLEANS - ULTIMATE COMPREHENSIVE GUIDE ⚡⚡⚡
// The most detailed, beginner-friendly guide to booleans ever created!
// Featuring: Alex's Detective Story, Memory Management, SVG Diagrams, 20 Exercises!

var booleans = {
    title: "Python Booleans - Complete Mastery",
    description: "Master True & False with Alex's Detective Agency!",
    breadcrumb: ["Data Types", "Booleans"],

    sections: [

        // ─────────────────────────────────────────────────────────────
        //  SECTION 1 – STORY INTRODUCTION
        // ─────────────────────────────────────────────────────────────
        {
            id: "bool-story-intro",
            title: "🕵️ Alex's Detective Agency – Introduction",
            content: `
                <h3>🎭 Welcome to Alex's Detective Agency!</h3>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">🕵️</div>
                        <h4 class="beginner-tip-title">Meet Alex – Your Boolean Learning Guide!</h4>
                    </div>
                    <p style="font-size: 18px; line-height: 1.9; color: var(--text-primary);">
                        Alex is a 17-year-old who runs a small detective agency with Python.
                        Every clue Alex investigates has exactly <strong>two possible answers</strong>:
                        either something is <strong>True</strong> or it is <strong>False</strong>.
                        No grey area. No "maybe". Just yes or no — that's a <strong>Boolean</strong>!
                    </p>
                    <ul style="margin-left: 20px; font-size: 16px; line-height: 1.8; color: var(--text-primary); margin-top: 12px;">
                        <li>🔍 <strong>Is the suspect at the scene?</strong> → True or False</li>
                        <li>🔑 <strong>Does the key open the door?</strong> → True or False</li>
                        <li>🕐 <strong>Is it past midnight?</strong> → True or False</li>
                        <li>💰 <strong>Is the safe unlocked?</strong> → True or False</li>
                        <li>📷 <strong>Did the camera capture footage?</strong> → True or False</li>
                    </ul>
                    <p style="font-size: 17px; line-height: 1.9; color: var(--text-primary); margin-top: 14px;">
                        <strong>Booleans are the YES/NO switches that drive every decision in Python!</strong> 🎯
                    </p>
                </div>

                <div class="visual-container">
                    <h4>🔍 Alex's Detective Dashboard Preview</h4>
                    <svg viewBox="0 0 900 480" style="max-width:100%;height:auto;">
                        <rect width="900" height="480" fill="#0f172a"/>
                        <text x="450" y="38" text-anchor="middle" fill="#818cf8" font-size="26" font-weight="bold">
                            Alex's Detective Agency – Case Dashboard
                        </text>
                        <rect x="50" y="60" width="800" height="390" fill="#1a1a2e" stroke="#10b981" stroke-width="3" rx="10"/>

                        <!-- Header -->
                        <text x="80" y="100" fill="#10b981" font-size="16" font-family="monospace">CASE #042 – The Missing Diamond</text>
                        <line x1="80" y1="110" x2="820" y2="110" stroke="#334155" stroke-width="1"/>

                        <!-- Clue checks -->
                        <text x="100" y="145" fill="#e2e8f0" font-size="14" font-family="monospace">suspect_at_scene  = True</text>
                        <rect x="720" y="128" width="120" height="26" fill="#10b981" rx="5"/>
                        <text x="780" y="146" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="bold">✅ TRUE</text>

                        <text x="100" y="185" fill="#e2e8f0" font-size="14" font-family="monospace">alibi_confirmed   = False</text>
                        <rect x="720" y="168" width="120" height="26" fill="#ef4444" rx="5"/>
                        <text x="780" y="186" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold">❌ FALSE</text>

                        <text x="100" y="225" fill="#e2e8f0" font-size="14" font-family="monospace">camera_footage    = True</text>
                        <rect x="720" y="208" width="120" height="26" fill="#10b981" rx="5"/>
                        <text x="780" y="226" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="bold">✅ TRUE</text>

                        <text x="100" y="265" fill="#e2e8f0" font-size="14" font-family="monospace">safe_unlocked     = False</text>
                        <rect x="720" y="248" width="120" height="26" fill="#ef4444" rx="5"/>
                        <text x="780" y="266" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold">❌ FALSE</text>

                        <text x="100" y="305" fill="#e2e8f0" font-size="14" font-family="monospace">fingerprints_match= True</text>
                        <rect x="720" y="288" width="120" height="26" fill="#10b981" rx="5"/>
                        <text x="780" y="306" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="bold">✅ TRUE</text>

                        <line x1="80" y1="325" x2="820" y2="325" stroke="#334155" stroke-width="1"/>

                        <text x="100" y="360" fill="#f59e0b" font-size="15" font-family="monospace">
                            can_arrest = suspect_at_scene and fingerprints_match and not alibi_confirmed
                        </text>
                        <rect x="720" y="370" width="120" height="30" fill="#f59e0b" rx="5"/>
                        <text x="780" y="391" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="bold">ARREST!</text>

                        <text x="450" y="445" text-anchor="middle" fill="#f59e0b" font-size="14" font-style="italic">
                            Every check above is a BOOLEAN! True or False — nothing in between! 🎯
                        </text>
                    </svg>
                </div>

                <div class="info-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4 style="font-size: 20px;">What You'll Master By the End</h4>
                        <ul style="font-size: 15px; line-height: 1.8; margin-left: 20px; margin-top: 8px;">
                            <li>✅ What <code>True</code> and <code>False</code> are and how Python stores them</li>
                            <li>✅ How Python decides what is "truthy" and "falsy"</li>
                            <li>✅ All comparison operators: <code>==</code> <code>!=</code> <code>&gt;</code> <code>&lt;</code> <code>&gt;=</code> <code>&lt;=</code></li>
                            <li>✅ All logical operators: <code>and</code> <code>or</code> <code>not</code></li>
                            <li>✅ Short-circuit evaluation — Python's secret speedup</li>
                            <li>✅ Boolean memory management and identity</li>
                            <li>✅ 20 real-world coding exercises!</li>
                        </ul>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# ALEX'S DETECTIVE AGENCY – BOOLEAN INTRO
# Every case decision is a True/False boolean!

print("=" * 65)
print("🕵️  ALEX'S DETECTIVE AGENCY – CASE #042")
print("=" * 65)
print()

# Collecting clues (all booleans!)
suspect_at_scene   = True
alibi_confirmed    = False
camera_footage     = True
safe_unlocked      = False
fingerprints_match = True

print("📋 CLUE REPORT:")
print(f"  Suspect at scene:   {suspect_at_scene}")
print(f"  Alibi confirmed:    {alibi_confirmed}")
print(f"  Camera footage:     {camera_footage}")
print(f"  Safe was unlocked:  {safe_unlocked}")
print(f"  Fingerprints match: {fingerprints_match}")
print()

# Making a decision using boolean logic
can_arrest = (suspect_at_scene and
              fingerprints_match and
              not alibi_confirmed)

print("🔍 ANALYSIS:")
print(f"  Suspect present AND fingerprints match AND no alibi:")
print(f"  {suspect_at_scene} AND {fingerprints_match} AND {not alibi_confirmed}")
print(f"  = {can_arrest}")
print()

if can_arrest:
    print("🚨 VERDICT: ARREST THE SUSPECT!")
else:
    print("🔍 VERDICT: More evidence needed.")

print()
print(f"Type of True:  {type(True)}")
print(f"Type of False: {type(False)}")
print()
print("💡 Booleans are Python's YES/NO decision makers!")`,
                explanation: `🕵️ <strong>Detective Logic with Booleans!</strong><br><br>

<strong>Key Concepts Introduced:</strong><br>
• Booleans have exactly 2 values: <code>True</code> or <code>False</code><br>
• Capital T and F — Python is case-sensitive!<br>
• Type is <code>bool</code> (a built-in Python type)<br>
• Combine with <code>and</code>, <code>or</code>, <code>not</code><br>
• Drive every decision / if-statement in Python<br><br>

<strong>Alex's Rule:</strong><br>
"Every clue is either True or False — no guessing!" 🔍`
            }
        },

        // ─────────────────────────────────────────────────────────────
        //  SECTION 2 – WHAT ARE BOOLEANS?
        // ─────────────────────────────────────────────────────────────
        {
            id: "bool-fundamentals",
            title: "⚡ What ARE Booleans? – Deep Dive",
            content: `
                <h3>🎯 Boolean Fundamentals: The On/Off Switch</h3>

                <p style="font-size: 18px; line-height: 1.9; font-weight: 500;">
                    A <strong>Boolean</strong> is the simplest data type in Python — it can only ever
                    be one of exactly two values: <code>True</code> or <code>False</code>.
                    Named after mathematician George Boole (1815–1864).
                </p>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">💡</div>
                        <h4 class="beginner-tip-title">Think: A Light Switch!</h4>
                    </div>
                    <p style="font-size: 17px; line-height: 1.9; color: var(--text-primary);">
                        A light switch has exactly two positions — ON or OFF. No "halfway".
                        A Boolean works the exact same way:
                    </p>
                    <ul style="margin-left: 20px; font-size: 16px; line-height: 1.8; color: var(--text-primary);">
                        <li>🔆 <strong>True</strong>  = Light ON  = 1 = Yes = Exists</li>
                        <li>🔅 <strong>False</strong> = Light OFF = 0 = No  = Does not exist</li>
                    </ul>
                    <p style="font-size: 16px; line-height: 1.8; color: var(--text-primary); margin-top: 10px;">
                        And just like a switch, Python won't let a boolean be "sort of on" — it's always one or the other!
                    </p>
                </div>

                <div class="visual-container">
                    <h4>🔍 Boolean Structure – Complete Anatomy</h4>
                    <svg viewBox="0 0 900 620" style="max-width:100%;height:auto;">
                        <rect width="900" height="620" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="26" font-weight="bold">
                            Boolean Data Type – Everything You Need to Know
                        </text>

                        <!-- TRUE block -->
                        <rect x="50" y="60" width="370" height="250" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="12"/>
                        <text x="235" y="100" text-anchor="middle" fill="#10b981" font-size="24" font-weight="bold">✅ True</text>

                        <rect x="80" y="115" width="310" height="40" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="6"/>
                        <text x="235" y="141" text-anchor="middle" fill="#10b981" font-size="15" font-family="monospace">type(True) → &lt;class 'bool'&gt;</text>

                        <rect x="80" y="170" width="310" height="40" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="6"/>
                        <text x="235" y="196" text-anchor="middle" fill="#f59e0b" font-size="15" font-family="monospace">int(True) → 1</text>

                        <text x="80" y="235" fill="#e2e8f0" font-size="14">✅ Represents: YES / ON / 1 / Exists</text>
                        <text x="80" y="260" fill="#e2e8f0" font-size="14">✅ Used in: if statements, loops, checks</text>
                        <text x="80" y="285" fill="#e2e8f0" font-size="14">✅ Uppercase T — <tspan fill="#ef4444">true</tspan> is an error!</text>

                        <!-- FALSE block -->
                        <rect x="480" y="60" width="370" height="250" fill="#1e293b" stroke="#ef4444" stroke-width="3" rx="12"/>
                        <text x="665" y="100" text-anchor="middle" fill="#ef4444" font-size="24" font-weight="bold">❌ False</text>

                        <rect x="510" y="115" width="310" height="40" fill="#0f172a" stroke="#ef4444" stroke-width="2" rx="6"/>
                        <text x="665" y="141" text-anchor="middle" fill="#ef4444" font-size="15" font-family="monospace">type(False) → &lt;class 'bool'&gt;</text>

                        <rect x="510" y="170" width="310" height="40" fill="#0f172a" stroke="#ef4444" stroke-width="2" rx="6"/>
                        <text x="665" y="196" text-anchor="middle" fill="#f59e0b" font-size="15" font-family="monospace">int(False) → 0</text>

                        <text x="510" y="235" fill="#e2e8f0" font-size="14">❌ Represents: NO / OFF / 0 / Empty</text>
                        <text x="510" y="260" fill="#e2e8f0" font-size="14">❌ Used in: failed checks, empty states</text>
                        <text x="510" y="285" fill="#e2e8f0" font-size="14">❌ Uppercase F — <tspan fill="#ef4444">false</tspan> is an error!</text>

                        <!-- Bool is a subclass of int -->
                        <rect x="50" y="330" width="800" height="90" fill="#1e293b" stroke="#818cf8" stroke-width="3" rx="12"/>
                        <text x="450" y="362" text-anchor="middle" fill="#818cf8" font-size="20" font-weight="bold">
                            🧬 Secret: bool is a SUBCLASS of int!
                        </text>
                        <text x="450" y="392" text-anchor="middle" fill="#e2e8f0" font-size="15">
                            True == 1 is True  |  False == 0 is True  |  True + True == 2  |  False * 99 == 0
                        </text>
                        <text x="450" y="412" text-anchor="middle" fill="#f59e0b" font-size="13" font-style="italic">
                            Python booleans are secretly integers! True=1, False=0
                        </text>

                        <!-- Common sources of booleans -->
                        <rect x="50" y="440" width="800" height="160" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="12"/>
                        <text x="450" y="472" text-anchor="middle" fill="#f59e0b" font-size="20" font-weight="bold">
                            🎯 Where Do Booleans Come From?
                        </text>
                        <text x="80" y="505" fill="#e2e8f0" font-size="14">1️⃣  Direct assignment:      is_raining = True</text>
                        <text x="80" y="528" fill="#e2e8f0" font-size="14">2️⃣  Comparison result:      age &gt; 18  →  True or False</text>
                        <text x="80" y="551" fill="#e2e8f0" font-size="14">3️⃣  Function return:        "hello".startswith("he")  →  True</text>
                        <text x="80" y="574" fill="#e2e8f0" font-size="14">4️⃣  bool() conversion:      bool(0)  →  False  |  bool("hi")  →  True</text>
                        <text x="80" y="597" fill="#e2e8f0" font-size="14">5️⃣  Logical expression:     x &gt; 0 and x &lt; 10  →  True or False</text>
                    </svg>
                </div>

                <div class="step-guide">
                    <h4 style="color: var(--success); margin-bottom: 20px; font-size: 20px;">
                        🎯 Creating and Using Booleans – Every Method
                    </h4>
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Direct Assignment</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# The simplest way – just assign True or False directly
is_logged_in   = True
has_permission = False
is_game_over   = False
door_is_open   = True

# Note: ALWAYS capital T and F!
# is_logged_in = true   ← NameError: name 'true' is not defined</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">From Comparisons (Most Common!)</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
age    = 20
score  = 85
name   = "Alex"

result1 = age >= 18         # True  (20 is >= 18)
result2 = score == 100      # False (85 is not 100)
result3 = name == "Alex"    # True
result4 = score > 90        # False (85 is not > 90)
result5 = name != "Bob"     # True  (Alex is not Bob)

print(result1, result2, result3, result4, result5)
# True False True False True</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Using bool() Conversion</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# bool() converts ANYTHING to True or False
print(bool(1))       # True  – non-zero numbers are True
print(bool(0))       # False – zero is always False
print(bool(-5))      # True  – negative numbers are True too!
print(bool("hello")) # True  – non-empty strings are True
print(bool(""))      # False – empty string is False
print(bool([1,2,3])) # True  – non-empty list is True
print(bool([]))      # False – empty list is False
print(bool(None))    # False – None is always False</pre>
                        </div>
                    </div>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4 style="font-size: 18px;">Most Common Boolean Mistakes!</h4>
                        <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;font-size:14px;">
# ❌ MISTAKE 1: Lowercase (NameError!)
is_valid = true    # NameError: name 'true' is not defined
is_valid = false   # NameError: name 'false' is not defined

# ❌ MISTAKE 2: Using = instead of == for comparison
if age = 18:       # SyntaxError! = assigns, == compares
    print("adult")

# ❌ MISTAKE 3: Comparing booleans unnecessarily
is_adult = True
if is_adult == True:   # Works but REDUNDANT!
    print("adult")

# ✅ CORRECT:
if is_adult:           # Clean, Pythonic!
    print("adult")</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# BOOLEAN FUNDAMENTALS - ALEX'S DETECTIVE DEMO

print("=" * 65)
print("⚡ BOOLEAN FUNDAMENTALS")
print("=" * 65)
print()

# DIRECT ASSIGNMENT
print("📌 DIRECT ASSIGNMENT:")
suspect_found  = True
alibi_valid    = False
case_closed    = False
print(f"  suspect_found = {suspect_found}  (type: {type(suspect_found).__name__})")
print(f"  alibi_valid   = {alibi_valid} (type: {type(alibi_valid).__name__})")
print()

# BOOL IS A SUBCLASS OF INT
print("🧬 BOOL IS A SUBCLASS OF INT:")
print(f"  int(True)  = {int(True)}")
print(f"  int(False) = {int(False)}")
print(f"  True + True = {True + True}")
print(f"  True * 10   = {True * 10}")
print(f"  False * 99  = {False * 99}")
print(f"  True == 1   = {True == 1}")
print(f"  False == 0  = {False == 0}")
print()

# bool() CONVERSION
print("🔄 bool() CONVERSION:")
values = [0, 1, -5, 42, "", "Alex", "0", [], [1,2], None]
for v in values:
    result = bool(v)
    marker = "✅ True " if result else "❌ False"
    print(f"  bool({str(v):<10}) → {marker}")
print()

# FROM COMPARISONS
print("🔍 ALEX'S CLUE COMPARISONS:")
suspect_age   = 34
evidence_score = 87
case_number   = "C042"

print(f"  suspect_age > 30      → {suspect_age > 30}")
print(f"  evidence_score == 100 → {evidence_score == 100}")
print(f"  evidence_score >= 80  → {evidence_score >= 80}")
print(f"  case_number == 'C042' → {case_number == 'C042'}")
print(f"  case_number != 'C001' → {case_number != 'C001'}")
print()

print("=" * 65)
print("💡 Booleans = Python's YES/NO decision makers!")
print("=" * 65)`,
                explanation: `⚡ <strong>Boolean Fundamentals Mastered!</strong><br><br>

<strong>Key Takeaways:</strong><br>
• Only 2 values: <code>True</code> and <code>False</code> (CAPITAL!)<br>
• Type is <code>bool</code>, subclass of <code>int</code><br>
• <code>True == 1</code>, <code>False == 0</code><br>
• <code>bool()</code> converts anything to boolean<br>
• Comparisons always return booleans<br><br>

<strong>Alex's Rule:</strong><br>
"Every clue answer is ALWAYS True or False!" 🕵️`
            }
        },

        // ─────────────────────────────────────────────────────────────
        //  SECTION 3 – TRUTHY & FALSY
        // ─────────────────────────────────────────────────────────────
        {
            id: "bool-truthy-falsy",
            title: "🌗 Truthy & Falsy – Python's Hidden Booleans",
            content: `
                <h3>🎯 Truthy & Falsy: Every Value Has a Boolean Soul</h3>

                <p style="font-size: 18px; line-height: 1.9; font-weight: 500;">
                    In Python, <strong>every value</strong> has a hidden boolean nature.
                    You don't need to write <code>True</code> or <code>False</code> explicitly —
                    Python can evaluate ANY value as one of them!
                </p>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">🌗</div>
                        <h4 class="beginner-tip-title">The Golden Falsy Rule – Memorize This!</h4>
                    </div>
                    <p style="font-size: 17px; line-height: 1.9; color: var(--text-primary);">
                        <strong>There are only 6 things that are Falsy in Python. EVERYTHING else is Truthy!</strong>
                    </p>
                    <ul style="margin-left: 20px; font-size: 16px; line-height: 1.8; color: var(--text-primary);">
                        <li>❌ <code>False</code> — the boolean False itself</li>
                        <li>❌ <code>0</code> — the integer zero</li>
                        <li>❌ <code>0.0</code> — the float zero</li>
                        <li>❌ <code>""</code> — empty string</li>
                        <li>❌ <code>[]</code> <code>{}</code> <code>()</code> — empty list, dict, tuple</li>
                        <li>❌ <code>None</code> — Python's null value</li>
                    </ul>
                    <p style="font-size: 17px; line-height: 1.9; color: var(--text-primary); margin-top: 12px;">
                        <strong>Everything else?</strong> → Truthy! 1, -5, "hello", [1,2,3], {"a":1}, etc.
                    </p>
                </div>

                <div class="visual-container">
                    <h4>🌗 Truthy vs Falsy – Complete Visual Map</h4>
                    <svg viewBox="0 0 900 700" style="max-width:100%;height:auto;">
                        <rect width="900" height="700" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="26" font-weight="bold">
                            Truthy vs Falsy – Every Value Explained
                        </text>

                        <!-- FALSY Column -->
                        <rect x="50" y="60" width="380" height="610" fill="#1e293b" stroke="#ef4444" stroke-width="3" rx="12"/>
                        <text x="240" y="95" text-anchor="middle" fill="#ef4444" font-size="22" font-weight="bold">
                            ❌ FALSY VALUES
                        </text>
                        <text x="240" y="118" text-anchor="middle" fill="#94a3b8" font-size="13">
                            bool() returns False for these
                        </text>

                        <rect x="75" y="135" width="330" height="42" fill="#0f172a" stroke="#ef4444" stroke-width="2" rx="6"/>
                        <text x="160" y="162" fill="#ef4444" font-size="16" font-family="monospace" font-weight="bold">False</text>
                        <text x="370" y="162" text-anchor="end" fill="#94a3b8" font-size="12">the boolean itself</text>

                        <rect x="75" y="190" width="330" height="42" fill="#0f172a" stroke="#ef4444" stroke-width="2" rx="6"/>
                        <text x="160" y="217" fill="#ef4444" font-size="16" font-family="monospace" font-weight="bold">0</text>
                        <text x="370" y="217" text-anchor="end" fill="#94a3b8" font-size="12">integer zero</text>

                        <rect x="75" y="245" width="330" height="42" fill="#0f172a" stroke="#ef4444" stroke-width="2" rx="6"/>
                        <text x="160" y="272" fill="#ef4444" font-size="16" font-family="monospace" font-weight="bold">0.0</text>
                        <text x="370" y="272" text-anchor="end" fill="#94a3b8" font-size="12">float zero</text>

                        <rect x="75" y="300" width="330" height="42" fill="#0f172a" stroke="#ef4444" stroke-width="2" rx="6"/>
                        <text x="160" y="327" fill="#ef4444" font-size="16" font-family="monospace" font-weight="bold">""  or  ''</text>
                        <text x="370" y="327" text-anchor="end" fill="#94a3b8" font-size="12">empty string</text>

                        <rect x="75" y="355" width="330" height="42" fill="#0f172a" stroke="#ef4444" stroke-width="2" rx="6"/>
                        <text x="160" y="382" fill="#ef4444" font-size="16" font-family="monospace" font-weight="bold">[]</text>
                        <text x="370" y="382" text-anchor="end" fill="#94a3b8" font-size="12">empty list</text>

                        <rect x="75" y="410" width="330" height="42" fill="#0f172a" stroke="#ef4444" stroke-width="2" rx="6"/>
                        <text x="160" y="437" fill="#ef4444" font-size="16" font-family="monospace" font-weight="bold">{}</text>
                        <text x="370" y="437" text-anchor="end" fill="#94a3b8" font-size="12">empty dict</text>

                        <rect x="75" y="465" width="330" height="42" fill="#0f172a" stroke="#ef4444" stroke-width="2" rx="6"/>
                        <text x="160" y="492" fill="#ef4444" font-size="16" font-family="monospace" font-weight="bold">()</text>
                        <text x="370" y="492" text-anchor="end" fill="#94a3b8" font-size="12">empty tuple</text>

                        <rect x="75" y="520" width="330" height="42" fill="#0f172a" stroke="#ef4444" stroke-width="2" rx="6"/>
                        <text x="160" y="547" fill="#ef4444" font-size="16" font-family="monospace" font-weight="bold">None</text>
                        <text x="370" y="547" text-anchor="end" fill="#94a3b8" font-size="12">null / nothing</text>

                        <rect x="75" y="590" width="330" height="55" fill="#0f172a" stroke="#818cf8" stroke-width="2" rx="6"/>
                        <text x="240" y="614" text-anchor="middle" fill="#10b981" font-size="13" font-weight="bold">Alex's Memory Trick:</text>
                        <text x="240" y="634" text-anchor="middle" fill="#e2e8f0" font-size="12">"ZERO, EMPTY, or NONE → False!"</text>

                        <!-- TRUTHY Column -->
                        <rect x="470" y="60" width="380" height="610" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="12"/>
                        <text x="660" y="95" text-anchor="middle" fill="#10b981" font-size="22" font-weight="bold">
                            ✅ TRUTHY VALUES
                        </text>
                        <text x="660" y="118" text-anchor="middle" fill="#94a3b8" font-size="13">
                            bool() returns True for these
                        </text>

                        <rect x="495" y="135" width="330" height="42" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="6"/>
                        <text x="580" y="162" fill="#10b981" font-size="16" font-family="monospace" font-weight="bold">True</text>
                        <text x="810" y="162" text-anchor="end" fill="#94a3b8" font-size="12">the boolean itself</text>

                        <rect x="495" y="190" width="330" height="42" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="6"/>
                        <text x="580" y="217" fill="#10b981" font-size="16" font-family="monospace" font-weight="bold">1  –5  42  99</text>
                        <text x="810" y="217" text-anchor="end" fill="#94a3b8" font-size="12">non-zero numbers</text>

                        <rect x="495" y="245" width="330" height="42" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="6"/>
                        <text x="580" y="272" fill="#10b981" font-size="16" font-family="monospace" font-weight="bold">3.14  –0.1</text>
                        <text x="810" y="272" text-anchor="end" fill="#94a3b8" font-size="12">non-zero floats</text>

                        <rect x="495" y="300" width="330" height="42" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="6"/>
                        <text x="580" y="327" fill="#10b981" font-size="16" font-family="monospace" font-weight="bold">"hello"  "0"  " "</text>
                        <text x="810" y="327" text-anchor="end" fill="#94a3b8" font-size="12">non-empty strings</text>

                        <rect x="495" y="355" width="330" height="42" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="6"/>
                        <text x="580" y="382" fill="#10b981" font-size="16" font-family="monospace" font-weight="bold">[1, 2, 3]  [0]</text>
                        <text x="810" y="382" text-anchor="end" fill="#94a3b8" font-size="12">non-empty lists</text>

                        <rect x="495" y="410" width="330" height="42" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="6"/>
                        <text x="580" y="437" fill="#10b981" font-size="16" font-family="monospace" font-weight="bold">{"a": 1}</text>
                        <text x="810" y="437" text-anchor="end" fill="#94a3b8" font-size="12">non-empty dict</text>

                        <rect x="495" y="465" width="330" height="42" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="6"/>
                        <text x="580" y="492" fill="#10b981" font-size="16" font-family="monospace" font-weight="bold">(1, 2)  (0,)</text>
                        <text x="810" y="492" text-anchor="end" fill="#94a3b8" font-size="12">non-empty tuples</text>

                        <rect x="495" y="520" width="330" height="42" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="6"/>
                        <text x="580" y="547" fill="#10b981" font-size="16" font-family="monospace" font-weight="bold">lambda x: x</text>
                        <text x="810" y="547" text-anchor="end" fill="#94a3b8" font-size="12">functions/objects</text>

                        <rect x="495" y="590" width="330" height="55" fill="#0f172a" stroke="#818cf8" stroke-width="2" rx="6"/>
                        <text x="660" y="614" text-anchor="middle" fill="#10b981" font-size="13" font-weight="bold">Alex's Memory Trick:</text>
                        <text x="660" y="634" text-anchor="middle" fill="#e2e8f0" font-size="12">"Has content → True!"</text>
                    </svg>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>"0" and 0 are VERY different!</h4>
                        <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;font-size:14px;">
# This catches many beginners!
print(bool(0))    # ❌ False – integer zero is Falsy
print(bool("0"))  # ✅ True  – string "0" is NOT empty, it has a character!
print(bool(0.0))  # ❌ False – float zero is Falsy
print(bool(" "))  # ✅ True  – a SPACE is a character, not empty!</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# TRUTHY & FALSY – ALEX'S COMPLETE TEST

print("=" * 65)
print("🌗 TRUTHY & FALSY – COMPLETE DEMONSTRATION")
print("=" * 65)
print()

def check(value):
    result = bool(value)
    verdict = "✅ TRUTHY" if result else "❌ FALSY "
    return f"  bool({str(value):<15}) → {verdict}"

# FALSY VALUES
print("❌ ALL FALSY VALUES:")
print(check(False))
print(check(0))
print(check(0.0))
print(check(""))
print(check([]))
print(check({}))
print(check(()))
print(check(None))
print()

# TRUTHY VALUES
print("✅ TRUTHY VALUES:")
print(check(True))
print(check(1))
print(check(-99))
print(check("Alex"))
print(check("0"))      # String "0" is truthy! Not 0
print(check(" "))      # A space is truthy!
print(check([0]))      # List with zero inside is truthy!
print(check({"a":1}))
print()

# PRACTICAL USE – Alex's case checks
print("🕵️  ALEX'S PRACTICAL TRUTHY/FALSY:")
clues = []          # empty = no clues
suspect_name = ""   # empty = no suspect
evidence_count = 3  # 3 pieces of evidence

if clues:
    print("Clues found!")
else:
    print("❌ No clues yet — list is empty (Falsy)")

if suspect_name:
    print(f"Suspect: {suspect_name}")
else:
    print("❌ No suspect identified yet (Falsy)")

if evidence_count:
    print(f"✅ {evidence_count} pieces of evidence (Truthy!)")

print()
print("💡 Empty = False | Has content = True!")`,
                explanation: `🌗 <strong>Truthy & Falsy Mastered!</strong><br><br>

<strong>The 6 Falsy Values:</strong><br>
<code>False</code>, <code>0</code>, <code>0.0</code>, <code>""</code>, <code>[]/{}/() </code>, <code>None</code><br><br>

<strong>Everything else is Truthy!</strong><br>
Even <code>"0"</code>, <code>" "</code>, <code>[0]</code> are Truthy!<br><br>

<strong>Alex's Memory Trick:</strong><br>
"ZERO, EMPTY, or NONE → False. Everything else → True!" 🕵️`
            }
        },

        // ─────────────────────────────────────────────────────────────
        //  SECTION 4 – COMPARISON OPERATORS
        // ─────────────────────────────────────────────────────────────
        {
            id: "bool-comparison-operators",
            title: "🔢 Comparison Operators – All 6 Explained",
            content: `
                <h3>🔍 Comparison Operators – How Python Compares Things</h3>

                <p style="font-size: 18px; line-height: 1.9; font-weight: 500;">
                    Comparison operators compare two values and always return a Boolean.
                    Alex uses these constantly to evaluate clues!
                </p>

                <div class="visual-container">
                    <h4>🔢 All 6 Comparison Operators – Visual Reference</h4>
                    <svg viewBox="0 0 900 820" style="max-width:100%;height:auto;">
                        <rect width="900" height="820" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="26" font-weight="bold">
                            All 6 Comparison Operators – Complete Guide
                        </text>
                        <text x="450" y="60" text-anchor="middle" fill="#94a3b8" font-size="14">
                            Comparing: suspect_age = 34 | score = 85 | name = "Alex"
                        </text>

                        <!-- == Equal -->
                        <rect x="50" y="80" width="800" height="110" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="80" y="115" fill="#10b981" font-size="22" font-weight="bold">== &nbsp; Equal To</text>
                        <rect x="80" y="128" width="740" height="48" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="6"/>
                        <text x="100" y="152" fill="#10b981" font-size="14" font-family="monospace">34 == 34  →  True  |  34 == 35  →  False  |  "Alex" == "Alex"  →  True</text>
                        <text x="80" y="180" fill="#94a3b8" font-size="13">⚡ Two equals signs! = assigns, == compares. Most common source of bugs!</text>

                        <!-- != Not Equal -->
                        <rect x="50" y="210" width="800" height="110" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="10"/>
                        <text x="80" y="245" fill="#3b82f6" font-size="22" font-weight="bold">!= &nbsp; Not Equal To</text>
                        <rect x="80" y="258" width="740" height="48" fill="#0f172a" stroke="#3b82f6" stroke-width="2" rx="6"/>
                        <text x="100" y="282" fill="#3b82f6" font-size="14" font-family="monospace">34 != 35  →  True  |  34 != 34  →  False  |  "Alex" != "Bob"  →  True</text>
                        <text x="80" y="310" fill="#94a3b8" font-size="13">⚡ ! means "NOT". != is the opposite of ==. Used to check for differences.</text>

                        <!-- > Greater Than -->
                        <rect x="50" y="340" width="800" height="110" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="10"/>
                        <text x="80" y="375" fill="#f59e0b" font-size="22" font-weight="bold">&gt; &nbsp; Greater Than</text>
                        <rect x="80" y="388" width="740" height="48" fill="#0f172a" stroke="#f59e0b" stroke-width="2" rx="6"/>
                        <text x="100" y="412" fill="#f59e0b" font-size="14" font-family="monospace">34 &gt; 18  →  True  |  85 &gt; 90  →  False  |  10 &gt; 10  →  False</text>
                        <text x="80" y="440" fill="#94a3b8" font-size="13">⚡ Strictly greater. 10 &gt; 10 is False — they must be UNEQUAL for True.</text>

                        <!-- < Less Than -->
                        <rect x="50" y="470" width="800" height="110" fill="#1e293b" stroke="#ec4899" stroke-width="3" rx="10"/>
                        <text x="80" y="505" fill="#ec4899" font-size="22" font-weight="bold">&lt; &nbsp; Less Than</text>
                        <rect x="80" y="518" width="740" height="48" fill="#0f172a" stroke="#ec4899" stroke-width="2" rx="6"/>
                        <text x="100" y="542" fill="#ec4899" font-size="14" font-family="monospace">18 &lt; 34  →  True  |  90 &lt; 85  →  False  |  10 &lt; 10  →  False</text>
                        <text x="80" y="570" fill="#94a3b8" font-size="13">⚡ Strictly less. The opposite of &gt;. 10 &lt; 10 is also False.</text>

                        <!-- >= Greater than or equal -->
                        <rect x="50" y="600" width="800" height="110" fill="#1e293b" stroke="#8b5cf6" stroke-width="3" rx="10"/>
                        <text x="80" y="635" fill="#8b5cf6" font-size="22" font-weight="bold">&gt;= &nbsp; Greater Than or Equal To</text>
                        <rect x="80" y="648" width="740" height="48" fill="#0f172a" stroke="#8b5cf6" stroke-width="2" rx="6"/>
                        <text x="100" y="672" fill="#8b5cf6" font-size="14" font-family="monospace">34 &gt;= 18  →  True  |  10 &gt;= 10  →  True  |  85 &gt;= 90  →  False</text>
                        <text x="80" y="700" fill="#94a3b8" font-size="13">⚡ True when left side is greater OR equal. 10 &gt;= 10 is True (they're equal).</text>

                        <!-- <= Less than or equal -->
                        <rect x="50" y="730" width="800" height="70" fill="#1e293b" stroke="#06b6d4" stroke-width="3" rx="10"/>
                        <text x="80" y="762" fill="#06b6d4" font-size="20" font-weight="bold">&lt;= &nbsp; Less Than or Equal To</text>
                        <text x="80" y="790" fill="#06b6d4" font-size="14" font-family="monospace">18 &lt;= 34  →  True  |  10 &lt;= 10  →  True  |  90 &lt;= 85  →  False</text>
                    </svg>
                </div>

                <div class="step-guide">
                    <h4 style="color: var(--success); margin-bottom: 20px; font-size: 20px;">
                        🕵️ Alex's Real Case Scenarios with Comparison Operators
                    </h4>
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Chained Comparisons (Python's Superpower!)</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# Python lets you CHAIN comparisons! Much cleaner!
age = 34

# Old way (two separate checks)
is_adult      = age >= 18 and age <= 65

# Python way (chained – reads like math!)
is_working_age = 18 <= age <= 65   # True (34 is between 18 and 65)
is_child       = 0 <= age < 13     # False
is_teen        = 13 <= age < 20    # False

# Clue score check
clue_score = 87
is_strong_clue = 70 <= clue_score <= 100  # True</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Comparing Strings</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# Strings compare alphabetically (lexicographic order)
print("apple" == "apple")  # True  – identical
print("apple" == "Apple")  # False – case sensitive!
print("apple" != "grape")  # True
print("apple" < "banana")  # True  – a comes before b alphabetically
print("z" > "a")           # True  – z comes after a

# Alex's use case: Check suspect names
suspect    = "Morgan"
known_name = "morgan"
same_person = suspect.lower() == known_name.lower()  # True!</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Identity vs Equality: is vs ==</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# == checks VALUE equality
# is  checks IDENTITY (same object in memory!)

a = [1, 2, 3]
b = [1, 2, 3]
c = a           # c points to SAME object as a

print(a == b)   # True  – same values
print(a is b)   # False – different objects in memory!
print(a is c)   # True  – c IS the same object as a

# Special case: None comparison
result = None
print(result == None)  # True (works but not recommended)
print(result is None)  # True (RECOMMENDED way to check None!)</pre>
                        </div>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# COMPARISON OPERATORS – ALEX'S EVIDENCE ANALYSIS

print("=" * 65)
print("🔢 ALL COMPARISON OPERATORS IN ACTION")
print("=" * 65)
print()

suspect_age  = 34
clue_score   = 85
suspect_name = "Morgan"

print("Variables: suspect_age=34, clue_score=85, name='Morgan'")
print()

# ALL 6 OPERATORS
print("6 COMPARISON OPERATORS:")
print("-" * 65)
print(f"  suspect_age == 34   →  {suspect_age == 34}")
print(f"  suspect_age == 35   →  {suspect_age == 35}")
print(f"  suspect_age != 35   →  {suspect_age != 35}")
print(f"  suspect_age > 30    →  {suspect_age > 30}")
print(f"  suspect_age < 30    →  {suspect_age < 30}")
print(f"  suspect_age >= 34   →  {suspect_age >= 34}")
print(f"  suspect_age <= 34   →  {suspect_age <= 34}")
print()

# CHAINED COMPARISONS
print("CHAINED COMPARISONS:")
print("-" * 65)
print(f"  18 <= suspect_age <= 65   →  {18 <= suspect_age <= 65}")
print(f"  70 <= clue_score  <= 100  →  {70 <= clue_score <= 100}")
print(f"  90 <= clue_score  <= 100  →  {90 <= clue_score <= 100}")
print()

# STRING COMPARISONS
print("STRING COMPARISONS:")
print("-" * 65)
print(f"  'Morgan' == 'Morgan'  →  {'Morgan' == 'Morgan'}")
print(f"  'Morgan' == 'morgan'  →  {'Morgan' == 'morgan'}")
print(f"  'Morgan' != 'Alex'    →  {'Morgan' != 'Alex'}")
print(f"  'apple' < 'banana'    →  {'apple' < 'banana'}")
print()

# ALEX'S REAL CASE CHECKS
print("ALEX'S CASE #042 – EVIDENCE CHECKS:")
print("-" * 65)
min_age_for_crime = 18
max_clue_score    = 100
required_evidence = 3
evidence_found    = 5

age_ok       = suspect_age >= min_age_for_crime
strong_clue  = 70 <= clue_score <= max_clue_score
enough_proof = evidence_found >= required_evidence

print(f"  Age qualifies (>= 18):       {age_ok}")
print(f"  Clue is strong (70-100):     {strong_clue}")
print(f"  Enough evidence (>= 3):      {enough_proof}")
print()

if age_ok and strong_clue and enough_proof:
    print("🚨 All checks passed – proceed to arrest!")
else:
    print("🔍 More evidence needed.")`,
                explanation: `🔢 <strong>Comparison Operators Mastered!</strong><br><br>

<strong>All 6 Operators:</strong><br>
<code>==</code> Equal | <code>!=</code> Not Equal<br>
<code>&gt;</code> Greater | <code>&lt;</code> Less<br>
<code>&gt;=</code> Greater/Equal | <code>&lt;=</code> Less/Equal<br><br>

<strong>Python Superpower:</strong><br>
Chain comparisons! <code>18 &lt;= age &lt;= 65</code> ✅<br><br>

<strong>Alex's Tip:</strong><br>
"= assigns, == compares — never mix them!" 🕵️`
            }
        },

        // ─────────────────────────────────────────────────────────────
        //  SECTION 5 – LOGICAL OPERATORS
        // ─────────────────────────────────────────────────────────────
        {
            id: "bool-logical-operators",
            title: "🧠 Logical Operators – and, or, not",
            content: `
                <h3>🧠 Logical Operators: Combining Boolean Decisions</h3>

                <p style="font-size: 18px; line-height: 1.9; font-weight: 500;">
                    Logical operators let you <strong>combine</strong> multiple boolean conditions
                    into one decision. Alex uses them to combine multiple clues!
                </p>

                <div class="visual-container">
                    <h4>🧠 AND, OR, NOT – Truth Tables & Visual Guide</h4>
                    <svg viewBox="0 0 900 900" style="max-width:100%;height:auto;">
                        <rect width="900" height="900" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="26" font-weight="bold">
                            Logical Operators – and, or, not
                        </text>

                        <!-- AND Section -->
                        <rect x="50" y="60" width="800" height="260" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="12"/>
                        <text x="450" y="95" text-anchor="middle" fill="#10b981" font-size="22" font-weight="bold">
                            AND – Both must be True
                        </text>
                        <text x="450" y="118" text-anchor="middle" fill="#94a3b8" font-size="14">
                            Like needing BOTH keys to open a safe
                        </text>

                        <!-- AND Truth Table -->
                        <rect x="80" y="130" width="340" height="165" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="8"/>
                        <text x="250" y="155" text-anchor="middle" fill="#10b981" font-size="15" font-weight="bold">AND TRUTH TABLE</text>
                        <text x="100" y="178" fill="#e2e8f0" font-size="14" font-family="monospace">True  and True   →  True  ✅</text>
                        <text x="100" y="200" fill="#e2e8f0" font-size="14" font-family="monospace">True  and False  →  False ❌</text>
                        <text x="100" y="222" fill="#e2e8f0" font-size="14" font-family="monospace">False and True   →  False ❌</text>
                        <text x="100" y="244" fill="#e2e8f0" font-size="14" font-family="monospace">False and False  →  False ❌</text>
                        <text x="250" y="286" text-anchor="middle" fill="#f59e0b" font-size="12">Only True when ALL are True!</text>

                        <!-- AND Real example -->
                        <rect x="450" y="130" width="360" height="165" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="8"/>
                        <text x="630" y="155" text-anchor="middle" fill="#10b981" font-size="15" font-weight="bold">ALEX'S EXAMPLE</text>
                        <text x="470" y="185" fill="#e2e8f0" font-size="13" font-family="monospace">has_key = True</text>
                        <text x="470" y="207" fill="#e2e8f0" font-size="13" font-family="monospace">knows_code = True</text>
                        <text x="470" y="235" fill="#10b981" font-size="13" font-family="monospace">can_open = has_key and knows_code</text>
                        <text x="470" y="260" fill="#10b981" font-size="14" font-weight="bold">→ True (BOTH are True!)</text>
                        <text x="470" y="285" fill="#ef4444" font-size="13" font-family="monospace">True and False → False</text>

                        <!-- OR Section -->
                        <rect x="50" y="340" width="800" height="260" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="12"/>
                        <text x="450" y="375" text-anchor="middle" fill="#f59e0b" font-size="22" font-weight="bold">
                            OR – At least one must be True
                        </text>
                        <text x="450" y="398" text-anchor="middle" fill="#94a3b8" font-size="14">
                            Like a door opening with ANY one key
                        </text>

                        <!-- OR Truth Table -->
                        <rect x="80" y="410" width="340" height="165" fill="#0f172a" stroke="#f59e0b" stroke-width="2" rx="8"/>
                        <text x="250" y="435" text-anchor="middle" fill="#f59e0b" font-size="15" font-weight="bold">OR TRUTH TABLE</text>
                        <text x="100" y="458" fill="#e2e8f0" font-size="14" font-family="monospace">True  or True   →  True  ✅</text>
                        <text x="100" y="480" fill="#e2e8f0" font-size="14" font-family="monospace">True  or False  →  True  ✅</text>
                        <text x="100" y="502" fill="#e2e8f0" font-size="14" font-family="monospace">False or True   →  True  ✅</text>
                        <text x="100" y="524" fill="#e2e8f0" font-size="14" font-family="monospace">False or False  →  False ❌</text>
                        <text x="250" y="566" text-anchor="middle" fill="#f59e0b" font-size="12">Only False when ALL are False!</text>

                        <!-- OR Real example -->
                        <rect x="450" y="410" width="360" height="165" fill="#0f172a" stroke="#f59e0b" stroke-width="2" rx="8"/>
                        <text x="630" y="435" text-anchor="middle" fill="#f59e0b" font-size="15" font-weight="bold">ALEX'S EXAMPLE</text>
                        <text x="470" y="465" fill="#e2e8f0" font-size="13" font-family="monospace">has_phone = False</text>
                        <text x="470" y="487" fill="#e2e8f0" font-size="13" font-family="monospace">has_radio = True</text>
                        <text x="470" y="515" fill="#f59e0b" font-size="13" font-family="monospace">can_call = has_phone or has_radio</text>
                        <text x="470" y="540" fill="#10b981" font-size="14" font-weight="bold">→ True (radio saves the day!)</text>
                        <text x="470" y="565" fill="#ef4444" font-size="13" font-family="monospace">False or False → False</text>

                        <!-- NOT Section -->
                        <rect x="50" y="620" width="800" height="250" fill="#1e293b" stroke="#ec4899" stroke-width="3" rx="12"/>
                        <text x="450" y="655" text-anchor="middle" fill="#ec4899" font-size="22" font-weight="bold">
                            NOT – Flips True to False, False to True
                        </text>
                        <text x="450" y="678" text-anchor="middle" fill="#94a3b8" font-size="14">
                            Like a mirror that shows the opposite
                        </text>

                        <!-- NOT Truth Table -->
                        <rect x="80" y="692" width="340" height="130" fill="#0f172a" stroke="#ec4899" stroke-width="2" rx="8"/>
                        <text x="250" y="717" text-anchor="middle" fill="#ec4899" font-size="15" font-weight="bold">NOT TRUTH TABLE</text>
                        <text x="100" y="742" fill="#e2e8f0" font-size="14" font-family="monospace">not True   →  False ❌</text>
                        <text x="100" y="766" fill="#e2e8f0" font-size="14" font-family="monospace">not False  →  True  ✅</text>
                        <text x="250" y="808" text-anchor="middle" fill="#f59e0b" font-size="12">Simple flip!</text>

                        <!-- NOT Real example -->
                        <rect x="450" y="692" width="360" height="130" fill="#0f172a" stroke="#ec4899" stroke-width="2" rx="8"/>
                        <text x="630" y="717" text-anchor="middle" fill="#ec4899" font-size="15" font-weight="bold">ALEX'S EXAMPLE</text>
                        <text x="470" y="745" fill="#e2e8f0" font-size="13" font-family="monospace">alibi_confirmed = False</text>
                        <text x="470" y="770" fill="#ec4899" font-size="13" font-family="monospace">no_alibi = not alibi_confirmed</text>
                        <text x="470" y="795" fill="#10b981" font-size="14" font-weight="bold">→ True (no alibi! suspicious!)</text>

                        <text x="450" y="854" text-anchor="middle" fill="#10b981" font-size="14" font-weight="bold">
                            Priority: not &gt; and &gt; or  (use parentheses to be clear!)
                        </text>
                    </svg>
                </div>

                <div class="step-guide">
                    <h4 style="color: var(--success); margin-bottom: 20px; font-size: 20px;">
                        🎯 Short-Circuit Evaluation – Python's Secret Speed Trick
                    </h4>
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">AND Short-Circuits on First False</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# Python STOPS evaluating "and" as soon as it finds a False!
# This is called "short-circuit evaluation"

def check_alibi():
    print("  Checking alibi...")
    return False  # alibi is invalid

suspect_found = False
# Python sees False, STOPS — never calls check_alibi()!
result = suspect_found and check_alibi()
# "Checking alibi..." is NEVER printed!

print(result)  # False
# Python saved time by not running check_alibi()!</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">OR Short-Circuits on First True</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# Python STOPS evaluating "or" as soon as it finds a True!

def expensive_check():
    print("  Running expensive check...")
    return True

has_evidence = True
# Python sees True, STOPS — never calls expensive_check()!
result = has_evidence or expensive_check()
# "Running expensive check..." is NEVER printed!

print(result)  # True
# Smart! Python skips unnecessary work!</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Practical Use: Safe Default Values</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# "or" trick for default values!
# If left side is Falsy, use right side

user_input = ""
name = user_input or "Anonymous"  # "" is falsy → use "Anonymous"
print(name)  # "Anonymous"

user_input2 = "Alex"
name2 = user_input2 or "Anonymous"  # "Alex" is truthy → use "Alex"
print(name2)  # "Alex"

# Alex's use case: Default suspect name
suspect = "" or "Unknown Suspect"
print(suspect)  # "Unknown Suspect"</pre>
                        </div>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# LOGICAL OPERATORS – ALEX'S COMPLETE CASE LOGIC

print("=" * 65)
print("🧠 LOGICAL OPERATORS – and, or, not")
print("=" * 65)
print()

# Case variables
suspect_at_scene   = True
alibi_confirmed    = False
has_weapon         = True
has_motive         = True
fingerprints_match = True
witness_saw_them   = False

print("CASE FACTS:")
print(f"  at_scene:    {suspect_at_scene}")
print(f"  alibi:       {alibi_confirmed}")
print(f"  weapon:      {has_weapon}")
print(f"  motive:      {has_motive}")
print(f"  prints:      {fingerprints_match}")
print(f"  witness:     {witness_saw_them}")
print()

# AND – all must be true
print("AND – All conditions must be True:")
print("-" * 65)
rock_solid = suspect_at_scene and fingerprints_match and has_motive
print(f"  at_scene AND prints AND motive  →  {rock_solid}")
impossible = suspect_at_scene and alibi_confirmed
print(f"  at_scene AND alibi_confirmed    →  {impossible}")
print()

# OR – at least one true
print("OR – At least one condition True:")
print("-" * 65)
some_proof = witness_saw_them or fingerprints_match
print(f"  witness OR fingerprints         →  {some_proof}")
no_proof   = witness_saw_them or alibi_confirmed
print(f"  witness OR alibi (both False)   →  {no_proof}")
print()

# NOT – flip
print("NOT – Flip True/False:")
print("-" * 65)
print(f"  not alibi_confirmed    →  {not alibi_confirmed}")
print(f"  not suspect_at_scene   →  {not suspect_at_scene}")
print()

# COMBINING ALL THREE
print("COMBINED LOGIC – Final arrest decision:")
print("-" * 65)
can_arrest = (suspect_at_scene and
              not alibi_confirmed and
              (fingerprints_match or witness_saw_them))

print(f"  at_scene AND not alibi AND (prints OR witness)")
print(f"  = {suspect_at_scene} AND {not alibi_confirmed} AND ({fingerprints_match} OR {witness_saw_them})")
print(f"  = {can_arrest}")
print()

# SHORT-CIRCUIT DEMO
print("SHORT-CIRCUIT EVALUATION:")
print("-" * 65)
x = 0
safe_divide = x != 0 and (100 / x > 5)  # Never divides by zero!
print(f"  x=0, (x!=0 and 100/x>5) → {safe_divide} (division never ran!)")
print()

# DEFAULT VALUE TRICK
print("OR DEFAULT VALUE TRICK:")
print("-" * 65)
username = ""
display_name = username or "Anonymous Detective"
print(f"  '' or 'Anonymous Detective' → '{display_name}'")

username2 = "Alex"
display_name2 = username2 or "Anonymous Detective"
print(f"  'Alex' or 'Anonymous Detective' → '{display_name2}'")`,
                explanation: `🧠 <strong>Logical Operators Mastered!</strong><br><br>

<strong>Three Operators:</strong><br>
• <code>and</code> — ALL must be True → True<br>
• <code>or</code> — ANY one True → True<br>
• <code>not</code> — Flips True↔False<br><br>

<strong>Secret Tricks:</strong><br>
• Short-circuit: Python stops early!<br>
• <code>x or "default"</code> — default values!<br>
• Priority: <code>not > and > or</code><br><br>

<strong>Alex's Rule:</strong><br>
"Combine clues with and/or/not!" 🕵️`
            }
        },

        // ─────────────────────────────────────────────────────────────
        //  SECTION 6 – BOOLEAN MEMORY MANAGEMENT
        // ─────────────────────────────────────────────────────────────
        {
            id: "bool-memory-management",
            title: "💾 Boolean Memory Management",
            content: `
                <h3>🧠 How Python Stores Booleans in Memory</h3>

                <p style="font-size: 18px; line-height: 1.9; font-weight: 500;">
                    Booleans are the most memory-efficient type in Python.
                    Python keeps only <strong>two</strong> boolean objects for the entire program!
                </p>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">🏛️</div>
                        <h4 class="beginner-tip-title">Think: Two Light Switches in a Control Room!</h4>
                    </div>
                    <p style="font-size: 17px; line-height: 1.9; color: var(--text-primary);">
                        Imagine a government control room with exactly two light switches:
                    </p>
                    <ul style="margin-left: 20px; font-size: 16px; line-height: 1.8; color: var(--text-primary);">
                        <li>🟢 <strong>The TRUE switch</strong> — lives at one memory address forever</li>
                        <li>🔴 <strong>The FALSE switch</strong> — lives at another memory address forever</li>
                        <li>📍 Every <code>True</code> variable in your program points to the SAME switch</li>
                        <li>📍 Every <code>False</code> variable points to the OTHER same switch</li>
                        <li>♻️ Python never creates new boolean objects — just reuses these two!</li>
                    </ul>
                    <p style="font-size: 17px; line-height: 1.9; color: var(--text-primary); margin-top: 12px;">
                        <strong>Result: Booleans are lightning fast and use almost zero memory!</strong> ⚡
                    </p>
                </div>

                <div class="visual-container">
                    <h4>💾 Boolean Memory – Step by Step</h4>
                    <svg viewBox="0 0 900 780" style="max-width:100%;height:auto;">
                        <rect width="900" height="780" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="26" font-weight="bold">
                            Boolean Memory Management in Python
                        </text>

                        <!-- STEP 1 -->
                        <rect x="50" y="60" width="800" height="160" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="12"/>
                        <text x="450" y="88" text-anchor="middle" fill="#10b981" font-size="20" font-weight="bold">
                            STEP 1: Python's Two Singleton Objects
                        </text>

                        <!-- TRUE singleton -->
                        <rect x="80" y="100" width="310" height="100" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="8"/>
                        <text x="235" y="128" text-anchor="middle" fill="#10b981" font-size="16" font-weight="bold">TRUE OBJECT</text>
                        <text x="100" y="152" fill="#e2e8f0" font-size="13" font-family="monospace">Address: 0x00000001</text>
                        <text x="100" y="172" fill="#10b981" font-size="18" font-weight="bold">True</text>
                        <text x="240" y="172" fill="#94a3b8" font-size="12">value = 1</text>
                        <text x="100" y="192" fill="#f59e0b" font-size="11">⭐ Only ONE exists in all of Python!</text>

                        <!-- FALSE singleton -->
                        <rect x="510" y="100" width="310" height="100" fill="#0f172a" stroke="#ef4444" stroke-width="2" rx="8"/>
                        <text x="665" y="128" text-anchor="middle" fill="#ef4444" font-size="16" font-weight="bold">FALSE OBJECT</text>
                        <text x="530" y="152" fill="#e2e8f0" font-size="13" font-family="monospace">Address: 0x00000002</text>
                        <text x="530" y="172" fill="#ef4444" font-size="18" font-weight="bold">False</text>
                        <text x="670" y="172" fill="#94a3b8" font-size="12">value = 0</text>
                        <text x="530" y="192" fill="#f59e0b" font-size="11">⭐ Only ONE exists in all of Python!</text>

                        <!-- STEP 2 -->
                        <rect x="50" y="240" width="800" height="180" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="12"/>
                        <text x="450" y="268" text-anchor="middle" fill="#3b82f6" font-size="20" font-weight="bold">
                            STEP 2: Multiple Variables, Same Objects
                        </text>
                        <text x="80" y="298" fill="#e2e8f0" font-size="14" font-family="monospace">a = True     b = True     c = True</text>
                        <text x="80" y="325" fill="#94a3b8" font-size="13">All three point to the EXACT same TRUE object!</text>

                        <!-- Variable boxes -->
                        <rect x="80" y="340" width="80" height="40" fill="#0f172a" stroke="#3b82f6" stroke-width="2" rx="6"/>
                        <text x="120" y="365" text-anchor="middle" fill="#3b82f6" font-size="14" font-weight="bold">a</text>
                        <rect x="280" y="340" width="80" height="40" fill="#0f172a" stroke="#3b82f6" stroke-width="2" rx="6"/>
                        <text x="320" y="365" text-anchor="middle" fill="#3b82f6" font-size="14" font-weight="bold">b</text>
                        <rect x="480" y="340" width="80" height="40" fill="#0f172a" stroke="#3b82f6" stroke-width="2" rx="6"/>
                        <text x="520" y="365" text-anchor="middle" fill="#3b82f6" font-size="14" font-weight="bold">c</text>

                        <!-- Arrows pointing to TRUE -->
                        <rect x="680" y="330" width="120" height="60" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="8"/>
                        <text x="740" y="365" text-anchor="middle" fill="#10b981" font-size="16" font-weight="bold">True</text>
                        <path d="M 160 360 L 680 360" stroke="#3b82f6" stroke-width="2" stroke-dasharray="6,3" marker-end="url(#arrowb)"/>
                        <path d="M 360 360 L 680 360" stroke="#3b82f6" stroke-width="2" stroke-dasharray="6,3"/>
                        <path d="M 560 360 L 680 360" stroke="#3b82f6" stroke-width="2" stroke-dasharray="6,3"/>

                        <text x="80" y="405" fill="#10b981" font-size="13">id(a) == id(b) == id(c) → True  |  a is b is c → True!</text>

                        <!-- STEP 3 -->
                        <rect x="50" y="440" width="800" height="170" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="12"/>
                        <text x="450" y="468" text-anchor="middle" fill="#f59e0b" font-size="20" font-weight="bold">
                            STEP 3: Comparison Results Point to Same Objects
                        </text>
                        <rect x="80" y="485" width="740" height="105" fill="#0f172a" stroke="#f59e0b" stroke-width="2" rx="8"/>
                        <text x="100" y="510" fill="#e2e8f0" font-size="14" font-family="monospace">x = (5 > 3)      # True  – points to THE True object</text>
                        <text x="100" y="535" fill="#e2e8f0" font-size="14" font-family="monospace">y = (10 == 10)   # True  – SAME True object!</text>
                        <text x="100" y="560" fill="#e2e8f0" font-size="14" font-family="monospace">z = True         # Same True object too!</text>
                        <text x="100" y="585" fill="#10b981" font-size="14" font-family="monospace">x is y is z      # → True! All same object!</text>

                        <!-- STEP 4 -->
                        <rect x="50" y="630" width="800" height="130" fill="#1e293b" stroke="#8b5cf6" stroke-width="3" rx="12"/>
                        <text x="450" y="658" text-anchor="middle" fill="#8b5cf6" font-size="20" font-weight="bold">
                            STEP 4: Why This Matters – Performance!
                        </text>
                        <text x="80" y="690" fill="#e2e8f0" font-size="14">✅ No memory allocation needed for booleans — they always exist</text>
                        <text x="80" y="715" fill="#e2e8f0" font-size="14">✅ Comparison is ultra-fast — just compare memory addresses</text>
                        <text x="80" y="740" fill="#e2e8f0" font-size="14">✅ Use <code style="color:#10b981;">is True</code> / <code style="color:#ef4444;">is False</code> only for explicit identity; use truthiness in if-statements</text>

                        <defs>
                            <marker id="arrowb" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto">
                                <polygon points="0 0, 10 5, 0 10" fill="#3b82f6"/>
                            </marker>
                        </defs>
                    </svg>
                </div>

                <div class="info-box">
                    <div class="box-icon">🔬</div>
                    <div class="box-content">
                        <h4 style="font-size: 19px;">is vs == for Booleans</h4>
                        <pre style="background:#000;color:#0f0;padding:14px;border-radius:8px;font-size:14px;">
# Since True and False are singletons, both work:
a = True
print(a == True)   # True  (value comparison)
print(a is True)   # True  (identity – same object!)

# BUT: is True is ONLY reliable for actual booleans
# For expressions that produce booleans, prefer truthiness:
result = (5 > 3)   # result IS True
print(result is True)  # True ✅

# RECOMMENDED: Just use the value directly in if-statements
if a:              # ✅ Pythonic!
    print("yes")
# NOT:
if a == True:      # ⚠️ Works but verbose
    print("yes")
if a is True:      # ⚠️ Use only when you need exact bool check
    print("yes")</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# BOOLEAN MEMORY MANAGEMENT – DEEP DIVE

print("=" * 65)
print("💾 BOOLEAN MEMORY MANAGEMENT")
print("=" * 65)
print()

# SINGLETONS
print("🏛️  SINGLETON OBJECTS:")
print("-" * 65)
a = True
b = True
c = (5 > 3)      # Comparison returning True
d = bool(1)      # bool() conversion

print(f"  a = True:      id = {id(a)}")
print(f"  b = True:      id = {id(b)}")
print(f"  c = (5>3):     id = {id(c)}")
print(f"  d = bool(1):   id = {id(d)}")
print()
print(f"  All same object?  a is b is c is d → {a is b is c is d}")
print()

e = False
f = False
g = (3 > 5)      # Comparison returning False
print(f"  e = False:     id = {id(e)}")
print(f"  f = False:     id = {id(f)}")
print(f"  g = (3>5):     id = {id(g)}")
print()
print(f"  All same object? e is f is g → {e is f is g}")
print()

# MEMORY SIZE
import sys
print("📦 MEMORY SIZE:")
print("-" * 65)
print(f"  Size of True:     {sys.getsizeof(True)}  bytes")
print(f"  Size of False:    {sys.getsizeof(False)} bytes")
print(f"  Size of 0:        {sys.getsizeof(0)}  bytes")
print(f"  Size of 'hello':  {sys.getsizeof('hello')} bytes")
print(f"  → Booleans are tiny and constant!")
print()

# BOOL ARITHMETIC (subclass of int)
print("🧮 BOOL ARITHMETIC (bool is subclass of int):")
print("-" * 65)
scores = [True, True, False, True, False, True]
true_count = sum(scores)  # True=1, False=0
print(f"  scores = {scores}")
print(f"  sum(scores) = {true_count}  (counts Trues!)")
print(f"  This works because True==1 and False==0")
print()

results = [True, False, True, True, False]
pass_rate = sum(results) / len(results) * 100
print(f"  Pass rate: {pass_rate}%")
print()

print("=" * 65)
print("💡 Python keeps only 2 boolean objects EVER!")
print("=" * 65)`,
                explanation: `💾 <strong>Boolean Memory Mastered!</strong><br><br>

<strong>Key Insights:</strong><br>
• Only <strong>2 boolean objects</strong> exist in Python<br>
• All <code>True</code> variables share the same object<br>
• Use <code>is</code> for identity, <code>==</code> for value<br>
• <code>True == 1</code>, so <code>sum([True, True, False])</code> = 2<br>
• Booleans use only ~28 bytes each<br><br>

<strong>Alex's Insight:</strong><br>
"Booleans are Python's most efficient type!" ⚡`
            }
        },

    ], // end sections

    // ─────────────────────────────────────────────────────────────
    //  PRACTICE EXERCISES – 20 TOTAL
    // ─────────────────────────────────────────────────────────────
    practiceExercises: [
        {
            id: "ex1", difficulty: "Easy",
            title: "Exercise 1: Create Booleans",
            description: "Practice creating True/False variables",
            starterCode: `# Create 5 boolean variables for a detective case
# is_suspect_found, has_evidence, case_closed, is_night, door_locked

`,
            solution: `is_suspect_found = True
has_evidence     = True
case_closed      = False
is_night         = True
door_locked      = False

print("CASE STATUS:")
print(f"  Suspect found:  {is_suspect_found}")
print(f"  Has evidence:   {has_evidence}")
print(f"  Case closed:    {case_closed}")
print(f"  Night time:     {is_night}")
print(f"  Door locked:    {door_locked}")`,
            explanation: "Boolean variables created! Always use True/False with capital letters! ✅"
        },
        {
            id: "ex2", difficulty: "Easy",
            title: "Exercise 2: bool() Conversion",
            description: "Convert different values using bool()",
            starterCode: `# Test what is Truthy and Falsy
values = [0, 1, -5, "", "hello", [], [0], None, "0"]
# Print bool() for each
`,
            solution: `values = [0, 1, -5, "", "hello", [], [0], None, "0"]

for v in values:
    result = bool(v)
    icon = "✅" if result else "❌"
    print(f"  {icon} bool({str(v):<10}) → {result}")`,
            explanation: "Truthy/Falsy mastered! Remember: 0, empty, None → False. Everything else → True! 🌗"
        },
        {
            id: "ex3", difficulty: "Easy",
            title: "Exercise 3: Comparison Operators",
            description: "Use all 6 comparison operators",
            starterCode: `age = 25
score = 78

# Use ==, !=, >, <, >=, <= to create 6 boolean results
`,
            solution: `age = 25
score = 78

is_adult      = age >= 18      # True
perfect_score = score == 100   # False
not_perfect   = score != 100   # True
high_score    = score > 75     # True
low_score     = score < 60     # False
pass_mark     = score >= 70    # True

print(f"  age >= 18      → {is_adult}")
print(f"  score == 100   → {perfect_score}")
print(f"  score != 100   → {not_perfect}")
print(f"  score > 75     → {high_score}")
print(f"  score < 60     → {low_score}")
print(f"  score >= 70    → {pass_mark}")`,
            explanation: "All 6 comparison operators used! Remember: == compares, = assigns! 🔢"
        },
        {
            id: "ex4", difficulty: "Easy",
            title: "Exercise 4: AND Operator",
            description: "Practice the AND logical operator",
            starterCode: `has_key     = True
knows_code  = True
is_employee = False

# Can open safe? (needs key AND code)
# Can enter building? (needs key AND is_employee)
`,
            solution: `has_key     = True
knows_code  = True
is_employee = False

can_open_safe    = has_key and knows_code
can_enter_building = has_key and is_employee

print(f"  has_key and knows_code    → {can_open_safe}")
print(f"  has_key and is_employee   → {can_enter_building}")
print()
print(f"  AND only True when ALL are True!")
print(f"  True AND True   = {True and True}")
print(f"  True AND False  = {True and False}")
print(f"  False AND False = {False and False}")`,
            explanation: "AND mastered! Both/all must be True for the result to be True! 🧠"
        },
        {
            id: "ex5", difficulty: "Easy",
            title: "Exercise 5: OR Operator",
            description: "Practice the OR logical operator",
            starterCode: `has_phone = False
has_radio = True
has_signal_flare = False

# Can call for help? (phone OR radio OR flare)
`,
            solution: `has_phone = False
has_radio = True
has_signal_flare = False

can_call_for_help = has_phone or has_radio or has_signal_flare

print(f"  phone: {has_phone}, radio: {has_radio}, flare: {has_signal_flare}")
print(f"  Can call for help: {can_call_for_help}")
print()
print("OR Truth Table:")
print(f"  True  OR True   = {True  or True}")
print(f"  True  OR False  = {True  or False}")
print(f"  False OR True   = {False or True}")
print(f"  False OR False  = {False or False}")`,
            explanation: "OR mastered! At least one True → result is True! 🧠"
        },
        {
            id: "ex6", difficulty: "Easy",
            title: "Exercise 6: NOT Operator",
            description: "Practice the NOT logical operator",
            starterCode: `alibi_confirmed = False
case_solved     = True

# Create: no_alibi, case_open, not_solved
`,
            solution: `alibi_confirmed = False
case_solved     = True

no_alibi  = not alibi_confirmed  # True
case_open = not case_solved      # False
not_solved = not case_solved     # False

print(f"  alibi_confirmed  = {alibi_confirmed}")
print(f"  not alibi        = {no_alibi}")
print()
print(f"  case_solved      = {case_solved}")
print(f"  not case_solved  = {case_open}")
print()
print("  NOT flips True↔False:")
print(f"  not True  = {not True}")
print(f"  not False = {not False}")`,
            explanation: "NOT mastered! It simply flips the boolean value! 🔄"
        },
        {
            id: "ex7", difficulty: "Medium",
            title: "Exercise 7: Combine AND, OR, NOT",
            description: "Combine all three logical operators",
            starterCode: `at_scene   = True
has_motive = True
alibi      = False
witnesses  = 0   # number of witnesses

# Can arrest? (at scene AND motive AND NOT alibi)
# Strong case? (can_arrest AND witnesses > 0)
`,
            solution: `at_scene   = True
has_motive = True
alibi      = False
witnesses  = 0

can_arrest   = at_scene and has_motive and not alibi
strong_case  = can_arrest and witnesses > 0
medium_case  = can_arrest and witnesses == 0

print(f"  at_scene AND motive AND NOT alibi → {can_arrest}")
print(f"  can_arrest AND witnesses > 0      → {strong_case}")
print(f"  can_arrest AND no witnesses       → {medium_case}")

if can_arrest:
    if strong_case:
        print("✅ STRONG CASE – Arrest with witnesses!")
    else:
        print("⚠️  MEDIUM CASE – Arrest but no witnesses")
else:
    print("❌ Cannot arrest yet")`,
            explanation: "Combined operators mastered! Use parentheses to make logic clear! 🕵️"
        },
        {
            id: "ex8", difficulty: "Medium",
            title: "Exercise 8: Chained Comparisons",
            description: "Use Python's chained comparison syntax",
            starterCode: `age   = 34
score = 85
hour  = 14  # 2 PM (24-hour format)

# Check: working age (18-65)?
# Check: good score (70-90)?
# Check: business hours (9-17)?
`,
            solution: `age   = 34
score = 85
hour  = 14

working_age    = 18 <= age   <= 65
good_score     = 70 <= score <= 90
business_hours = 9  <= hour  <= 17

print(f"  18 <= {age}   <= 65  → {working_age}")
print(f"  70 <= {score} <= 90  → {good_score}")
print(f"  9  <= {hour}  <= 17  → {business_hours}")
print()
print(f"  All conditions met: {working_age and good_score and business_hours}")`,
            explanation: "Chained comparisons mastered! Much cleaner than two separate checks! ✅"
        },
        {
            id: "ex9", difficulty: "Medium",
            title: "Exercise 9: Truthy/Falsy in if-statements",
            description: "Use truthy/falsy values directly in conditions",
            starterCode: `clues   = []       # empty list
suspect = ""       # empty string
evidence_count = 5 # positive number

# Check each with if – don't use == or bool()!
`,
            solution: `clues          = []
suspect        = ""
evidence_count = 5

if clues:
    print(f"Found clues: {clues}")
else:
    print("❌ No clues yet (empty list is Falsy)")

if suspect:
    print(f"Suspect: {suspect}")
else:
    print("❌ No suspect name (empty string is Falsy)")

if evidence_count:
    print(f"✅ {evidence_count} pieces of evidence (truthy!)")
else:
    print("No evidence")

print()
print("💡 Python evaluates any value as True/False automatically!")`,
            explanation: "Truthy/Falsy in conditions mastered! Pythonic and clean! ✨"
        },
        {
            id: "ex10", difficulty: "Medium",
            title: "Exercise 10: Default Value Trick",
            description: "Use OR for default values",
            starterCode: `# Use the 'or' trick to set default values
username  = ""     # empty – use default
location  = None   # None  – use default
case_name = "C042" # has value – keep it

`,
            solution: `username  = ""
location  = None
case_name = "C042"

display_name  = username  or "Anonymous Detective"
display_loc   = location  or "Unknown Location"
display_case  = case_name or "No Case"

print(f"  username  = {repr(username)}")
print(f"  display   = '{display_name}'")
print()
print(f"  location  = {location}")
print(f"  display   = '{display_loc}'")
print()
print(f"  case_name = '{case_name}'")
print(f"  display   = '{display_case}'  (kept original!)")
print()
print("💡 'or' returns first truthy value, or the last value!")`,
            explanation: "Default value trick mastered! Great for handling missing user input! 🎯"
        },
        {
            id: "ex11", difficulty: "Medium",
            title: "Exercise 11: Boolean Arithmetic",
            description: "Use booleans as numbers (True=1, False=0)",
            starterCode: `# Count passing scores using boolean arithmetic
scores = [45, 78, 92, 55, 88, 60, 73, 41, 95, 67]
pass_mark = 60

# Count passes, calculate pass rate
`,
            solution: `scores    = [45, 78, 92, 55, 88, 60, 73, 41, 95, 67]
pass_mark = 60

# Each comparison returns True(1) or False(0)
passes = [s >= pass_mark for s in scores]
print(f"  Scores:    {scores}")
print(f"  Passes:    {passes}")
print()

total_passed = sum(passes)      # True=1, so sum counts Trues
pass_rate    = total_passed / len(scores) * 100

print(f"  Passed: {total_passed}/{len(scores)}")
print(f"  Pass rate: {pass_rate:.0f}%")
print()
print("  Individual results:")
for score, passed in zip(scores, passes):
    icon = "✅" if passed else "❌"
    print(f"    {icon} {score}")`,
            explanation: "Boolean arithmetic mastered! sum() on booleans counts True values! 📊"
        },
        {
            id: "ex12", difficulty: "Medium",
            title: "Exercise 12: Short-Circuit Evaluation",
            description: "Understand and use short-circuit evaluation",
            starterCode: `# Demonstrate short-circuit evaluation safely

def risky_divide(a, b):
    print(f"    [risky_divide called with {a}, {b}]")
    return a / b

x = 0
# Use AND short-circuit to avoid division by zero
`,
            solution: `def risky_divide(a, b):
    print(f"    [risky_divide({a}, {b}) called!]")
    return a / b

x = 0
print("Test 1: x = 0")
# x != 0 is False → AND short-circuits, risky_divide NEVER called
result = x != 0 and risky_divide(10, x) > 5
print(f"  x != 0 and risky_divide(10, x) > 5 → {result}")
print("  (risky_divide was NOT called — saved from crash!)")
print()

x = 5
print("Test 2: x = 5")
# x != 0 is True → AND continues, risky_divide IS called
result = x != 0 and risky_divide(10, x) > 5
print(f"  Result: {result}")
print()

print("OR Short-circuit:")
print("True or risky_divide(1, 0) → ", end="")
result2 = True or risky_divide(1, 0)   # True → OR stops, no crash!
print(f"{result2} (never called risky_divide!)")`,
            explanation: "Short-circuit evaluation mastered! Python stops early to save work! ⚡"
        },
        {
            id: "ex13", difficulty: "Medium",
            title: "Exercise 13: String Comparisons",
            description: "Compare strings with boolean operators",
            starterCode: `suspect1 = "Morgan"
suspect2 = "morgan"
suspect3 = "Alex"

# Check if suspect1 and suspect2 are the same person (case-insensitive)
# Check if any suspect is named "Alex"
`,
            solution: `suspect1 = "Morgan"
suspect2 = "morgan"
suspect3 = "Alex"

same_person    = suspect1.lower() == suspect2.lower()
any_alex       = suspect1 == "Alex" or suspect2 == "Alex" or suspect3 == "Alex"
all_different  = (suspect1.lower() != suspect2.lower() and
                  suspect1.lower() != suspect3.lower() and
                  suspect2.lower() != suspect3.lower())

print(f"  '{suspect1}' same as '{suspect2}'? {same_person}")
print(f"  Any suspect named Alex? {any_alex}")
print(f"  All different names? {all_different}")
print()
print("  Alphabetical order check:")
print(f"  'Alex' < 'Morgan' → {'Alex' < 'Morgan'}  (A comes before M)")`,
            explanation: "String comparisons mastered! Always .lower() for case-insensitive checks! 🔤"
        },
        {
            id: "ex14", difficulty: "Hard",
            title: "Exercise 14: Access Control System",
            description: "Build a role-based access control checker",
            starterCode: `def check_access(user_role, hour, has_badge):
    # Admin: always allowed
    # Staff: allowed with badge, 8AM-6PM
    # Guest: not allowed after 5PM or without badge
    pass

print(check_access("admin", 22, False))   # True
print(check_access("staff", 10, True))    # True
print(check_access("staff", 10, False))   # False
print(check_access("guest", 15, True))    # True
print(check_access("guest", 18, True))    # False
`,
            solution: `def check_access(user_role, hour, has_badge):
    if user_role == "admin":
        return True
    elif user_role == "staff":
        return has_badge and (8 <= hour <= 18)
    elif user_role == "guest":
        return has_badge and hour < 17
    else:
        return False

tests = [
    ("admin", 22, False, True),
    ("staff", 10, True,  True),
    ("staff", 10, False, False),
    ("guest", 15, True,  True),
    ("guest", 18, True,  False),
    ("guest", 14, False, False),
]
for role, hour, badge, expected in tests:
    result = check_access(role, hour, badge)
    icon = "✅" if result == expected else "❌ WRONG"
    print(f"  {icon} check_access('{role}', {hour}, {badge}) → {result}")`,
            explanation: "Access control system built! Boolean logic controls real-world systems! 🔐"
        },
        {
            id: "ex15", difficulty: "Hard",
            title: "Exercise 15: Password Validator",
            description: "Validate passwords using boolean logic",
            starterCode: `def validate_password(password):
    # Must be 8+ chars
    # Must have uppercase
    # Must have lowercase
    # Must have digit
    # Must have special char (!@#$)
    # Return (is_valid, list_of_failures)
    pass

print(validate_password("Pass1!ab"))
print(validate_password("weak"))
`,
            solution: `def validate_password(password):
    failures = []
    
    long_enough = len(password) >= 8
    has_upper   = any(c.isupper() for c in password)
    has_lower   = any(c.islower() for c in password)
    has_digit   = any(c.isdigit() for c in password)
    has_special = any(c in "!@#$%^&*" for c in password)
    
    if not long_enough: failures.append("Need 8+ characters")
    if not has_upper:   failures.append("Need uppercase letter")
    if not has_lower:   failures.append("Need lowercase letter")
    if not has_digit:   failures.append("Need a digit")
    if not has_special: failures.append("Need special char (!@#$)")
    
    is_valid = long_enough and has_upper and has_lower and has_digit and has_special
    return is_valid, failures

passwords = ["Pass1!ab", "weak", "NOLOWER1!", "allupper!", "NoSpecial1"]
for pw in passwords:
    valid, issues = validate_password(pw)
    icon = "✅" if valid else "❌"
    print(f"  {icon} '{pw}'")
    for issue in issues:
        print(f"      → {issue}")`,
            explanation: "Password validator built! Boolean logic makes security possible! 🔒"
        },
        {
            id: "ex16", difficulty: "Hard",
            title: "Exercise 16: Boolean Filter",
            description: "Filter a list using boolean conditions",
            starterCode: `suspects = [
    {"name": "Alex",   "age": 32, "has_alibi": False, "criminal_record": True},
    {"name": "Morgan", "age": 45, "has_alibi": True,  "criminal_record": False},
    {"name": "Jordan", "age": 28, "has_alibi": False, "criminal_record": True},
    {"name": "Casey",  "age": 55, "has_alibi": False, "criminal_record": False},
]
# Filter: no alibi AND over 30 AND has criminal record
`,
            solution: `suspects = [
    {"name": "Alex",   "age": 32, "has_alibi": False, "criminal_record": True},
    {"name": "Morgan", "age": 45, "has_alibi": True,  "criminal_record": False},
    {"name": "Jordan", "age": 28, "has_alibi": False, "criminal_record": True},
    {"name": "Casey",  "age": 55, "has_alibi": False, "criminal_record": False},
]

print("ALL SUSPECTS:")
for s in suspects:
    print(f"  {s['name']:8} | age:{s['age']} | alibi:{s['has_alibi']} | record:{s['criminal_record']}")

print()
print("TOP SUSPECTS (no alibi + over 30 + has record):")
top_suspects = [
    s for s in suspects
    if not s["has_alibi"] and s["age"] > 30 and s["criminal_record"]
]

if top_suspects:
    for s in top_suspects:
        print(f"  🚨 {s['name']} – INVESTIGATE!")
else:
    print("  No top suspects found")

print()
print(f"Total suspects: {len(suspects)}")
print(f"Top suspects:   {len(top_suspects)}")`,
            explanation: "Boolean filtering mastered! Real detective work with Python! 🕵️"
        },
        {
            id: "ex17", difficulty: "Hard",
            title: "Exercise 17: Decision Tree",
            description: "Build a multi-level boolean decision tree",
            starterCode: `def assess_case(evidence_count, has_witness, suspect_fled,
               alibi_proven, physical_evidence):
    # Build a decision tree using boolean logic
    # Return: "ARREST", "INVESTIGATE", or "RELEASE"
    pass
`,
            solution: `def assess_case(evidence_count, has_witness, suspect_fled,
               alibi_proven, physical_evidence):
    
    strong_evidence  = evidence_count >= 3 and physical_evidence
    witness_support  = has_witness and not alibi_proven
    fled_suspicious  = suspect_fled and not alibi_proven
    
    if strong_evidence and (witness_support or fled_suspicious):
        return "ARREST"
    elif strong_evidence or witness_support or fled_suspicious:
        return "INVESTIGATE"
    else:
        return "RELEASE"

test_cases = [
    (5, True,  True,  False, True,  "ARREST"),
    (1, False, False, True,  False, "RELEASE"),
    (3, False, True,  False, False, "INVESTIGATE"),
    (4, True,  False, False, True,  "INVESTIGATE"),
]

print("CASE ASSESSMENTS:")
for ev, wit, fled, alibi, physical, expected in test_cases:
    result = assess_case(ev, wit, fled, alibi, physical)
    icon = "✅" if result == expected else "❌"
    print(f"  {icon} evidence={ev}, witness={wit}, fled={fled}, "
          f"alibi={alibi}, physical={physical}")
    print(f"     → {result}")`,
            explanation: "Decision tree built! Nested boolean logic powers expert systems! 🌳"
        },
        {
            id: "ex18", difficulty: "Hard",
            title: "Exercise 18: Boolean Counter",
            description: "Count different boolean outcomes",
            starterCode: `# Analyse a list of case outcomes
outcomes = [True, False, True, True, False, True, False, True, True, False]

# Count: total, passed, failed, pass_rate
# Find: all_passed, any_passed, none_passed
`,
            solution: `outcomes = [True, False, True, True, False, True, False, True, True, False]

total    = len(outcomes)
passed   = sum(outcomes)            # True=1, so sum = count of True
failed   = total - passed
pass_rate = passed / total * 100

all_passed  = all(outcomes)         # True only if ALL are True
any_passed  = any(outcomes)         # True if at least one is True
none_passed = not any(outcomes)     # True if ALL are False

print(f"  Outcomes: {outcomes}")
print()
print(f"  Total:    {total}")
print(f"  Passed:   {passed}")
print(f"  Failed:   {failed}")
print(f"  Rate:     {pass_rate:.0f}%")
print()
print(f"  all()  → {all_passed}   (all True?)")
print(f"  any()  → {any_passed}   (any True?)")
print(f"  none   → {none_passed}  (none True?)")`,
            explanation: "Boolean analysis mastered! all(), any(), sum() are powerful boolean tools! 📊"
        },
        {
            id: "ex19", difficulty: "Hard",
            title: "Exercise 19: all() and any()",
            description: "Master Python's built-in all() and any() functions",
            starterCode: `clues = [
    {"type": "fingerprint", "reliable": True,  "strength": 85},
    {"type": "testimony",   "reliable": False, "strength": 40},
    {"type": "cctv",        "reliable": True,  "strength": 92},
    {"type": "phone_log",   "reliable": True,  "strength": 78},
]
# Are ALL clues reliable? Is ANY clue strength > 90?
# Are ALL strengths >= 70?
`,
            solution: `clues = [
    {"type": "fingerprint", "reliable": True,  "strength": 85},
    {"type": "testimony",   "reliable": False, "strength": 40},
    {"type": "cctv",        "reliable": True,  "strength": 92},
    {"type": "phone_log",   "reliable": True,  "strength": 78},
]

all_reliable       = all(c["reliable"] for c in clues)
any_high_strength  = any(c["strength"] > 90 for c in clues)
all_strong_enough  = all(c["strength"] >= 70 for c in clues)
reliable_count     = sum(c["reliable"] for c in clues)

print("CLUE ANALYSIS:")
for c in clues:
    icon = "✅" if c["reliable"] else "❌"
    print(f"  {icon} {c['type']:15} strength: {c['strength']}")

print()
print(f"  all() reliable:         {all_reliable}")
print(f"  any() strength > 90:    {any_high_strength}")
print(f"  all() strength >= 70:   {all_strong_enough}")
print(f"  Reliable count:         {reliable_count}/{len(clues)}")`,
            explanation: "all() and any() mastered! Essential tools for list-based boolean checks! ✅"
        },
        {
            id: "ex20", difficulty: "Hard",
            title: "Exercise 20: Alex's Complete Case System",
            description: "Build a complete detective case management system!",
            starterCode: `# Build a complete case assessment system!
# Use everything you learned about booleans!
`,
            solution: `# COMPLETE DETECTIVE CASE SYSTEM

class Case:
    def __init__(self, case_id, suspect, clues, alibi):
        self.case_id  = case_id
        self.suspect  = suspect
        self.clues    = clues       # list of booleans (clue strength)
        self.alibi    = alibi       # boolean
        
    @property
    def has_strong_clues(self):
        return sum(self.clues) >= 3 and all(c for c in self.clues if c is not None)
    
    @property
    def clue_score(self):
        return sum(1 for c in self.clues if c) * 25
    
    @property
    def can_arrest(self):
        return (not self.alibi and
                len(self.clues) >= 2 and
                any(self.clues))
    
    @property
    def verdict(self):
        if not self.can_arrest:
            return "RELEASE"
        score = self.clue_score
        if score >= 75:
            return "ARREST – STRONG CASE"
        elif score >= 50:
            return "ARREST – MODERATE CASE"
        else:
            return "INVESTIGATE MORE"
    
    def report(self):
        print(f"  Case {self.case_id}: {self.suspect}")
        print(f"  Clues:       {self.clues}")
        print(f"  Alibi:       {self.alibi}")
        print(f"  Clue Score:  {self.clue_score}%")
        print(f"  Can Arrest:  {self.can_arrest}")
        print(f"  Verdict:     {self.verdict}")
        print()

cases = [
    Case("C001", "Morgan", [True, True, True, False], False),
    Case("C002", "Alex",   [True, False, False],      True),
    Case("C003", "Jordan", [True, True, False, True],  False),
]

print("=" * 60)
print("ALEX'S DETECTIVE AGENCY – CASE REPORTS")
print("=" * 60)
print()
for case in cases:
    case.report()

arrests = [c for c in cases if "ARREST" in c.verdict]
print(f"Total cases: {len(cases)}")
print(f"Arrests:     {len(arrests)}")
print(f"Arrest rate: {len(arrests)/len(cases)*100:.0f}%")`,
            explanation: `🎉 <strong>ULTIMATE BOOLEAN ACHIEVEMENT!</strong><br><br>

You built a complete detective case system using:<br>
• Boolean properties<br>
• all(), any(), sum() on booleans<br>
• Complex combined conditions<br>
• Boolean arithmetic for scoring<br><br>

<strong>You're now a boolean master! 🏆</strong>`
        }
    ],

    summary: `
        <h3>🎉 Boolean Mastery Achieved!</h3>
        <div class="info-box">
            <div class="box-icon">🏆</div>
            <div class="box-content">
                <h4 style="font-size: 20px;">What You've Mastered</h4>
                <ul style="font-size: 15px; line-height: 1.8; margin-left: 20px; margin-top: 8px;">
                    <li>✅ <strong>Boolean basics</strong> – True, False, bool type</li>
                    <li>✅ <strong>Truthy & Falsy</strong> – every value has a boolean soul</li>
                    <li>✅ <strong>Comparison operators</strong> – all 6: ==, !=, &gt;, &lt;, &gt;=, &lt;=</li>
                    <li>✅ <strong>Logical operators</strong> – and, or, not with truth tables</li>
                    <li>✅ <strong>Short-circuit evaluation</strong> – Python's speed trick</li>
                    <li>✅ <strong>Memory management</strong> – singleton objects, is vs ==</li>
                    <li>✅ <strong>Boolean arithmetic</strong> – True=1, sum(), all(), any()</li>
                    <li>✅ <strong>20 real-world exercises</strong> – from basic to detective system!</li>
                </ul>
                <p style="font-size: 17px; margin-top: 14px; font-weight: bold; color: var(--success);">
                    Alex says: "You can now write real conditional logic for ANY program!" 🕵️
                </p>
            </div>
        </div>
    `
};

console.log("✅ ULTIMATE Booleans module loaded – Alex's Detective Agency is open for business!");