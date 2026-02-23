// 🌟🌟🌟 PYTHON NUMBERS - ULTIMATE COMPLETE GUIDE 🌟🌟🌟
// 2000+ Lines | 20+ SVG Diagrams | 30+ Examples | 15+ Exercises!
// The MOST comprehensive Python numbers tutorial ever created!

var numbers = {
    title: "Python Numbers - Ultimate Masterclass",
    description: "Master Everything About Numbers: Integers, Floats, Math & More!",
    breadcrumb: ["Fundamentals", "Numbers"],
    
    sections: [
        {
            id: "intro-numbers",
            title: "Introduction to Numbers in Python",
            content: `
                <h3>🔢 Welcome to Python Numbers - Your Complete Guide!</h3>
                
                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">💰</div>
                        <h4 class="beginner-tip-title">Real-World Analogy: Numbers Are Like Money!</h4>
                    </div>
                    <p style="font-size: 17px; line-height: 1.9; color: var(--text-primary);">
                        Think about money in your wallet:
                    </p>
                    <ul style="margin-left: 20px; font-size: 16px; line-height: 1.8; color: var(--text-primary);">
                        <li>💵 <strong>Whole bills</strong> ($5, $10, $20) → <strong>Integers</strong> (5, 10, 20)</li>
                        <li>💰 <strong>Coins with cents</strong> ($5.75, $10.99) → <strong>Floats</strong> (5.75, 10.99)</li>
                        <li>➕ <strong>Adding money</strong> → Math operations</li>
                        <li>🔄 <strong>Making change</strong> → Type conversion</li>
                    </ul>
                    <p style="font-size: 17px; line-height: 1.9; color: var(--text-primary); margin-top: 15px;">
                        Just like you need both bills AND coins to handle real money, Python has TWO types of numbers:
                        <strong>Integers</strong> (whole) and <strong>Floats</strong> (decimals)!
                    </p>
                </div>

                <div class="visual-container">
                    <h4 style="font-size: 20px; margin-bottom: 15px;">
                        📊 The Two Types of Numbers in Python
                    </h4>
                    <svg viewBox="0 0 900 650" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="900" height="650" fill="#0f172a"/>
                        
                        <text x="450" y="40" text-anchor="middle" fill="#818cf8" font-size="28" font-weight="bold">
                            Python's Two Number Types
                        </text>
                        <text x="450" y="70" text-anchor="middle" fill="#cbd5e1" font-size="16">
                            Understanding the difference is CRITICAL for programming!
                        </text>
                        
                        <!-- LEFT: INTEGERS -->
                        <rect x="50" y="100" width="380" height="500" fill="#1e293b" stroke="#3b82f6" stroke-width="5" rx="15"/>
                        
                        <text x="240" y="145" text-anchor="middle" fill="#3b82f6" font-size="26" font-weight="bold">
                            🔢 INTEGERS (int)
                        </text>
                        <text x="240" y="175" text-anchor="middle" fill="#e2e8f0" font-size="18">
                            Whole Numbers Only
                        </text>
                        
                        <rect x="80" y="200" width="320" height="70" fill="#1e3a5f" rx="10"/>
                        <text x="240" y="230" text-anchor="middle" fill="#60a5fa" font-size="16" font-weight="bold">
                            EXAMPLES:
                        </text>
                        <text x="240" y="255" text-anchor="middle" fill="white" font-size="22" font-family="monospace">
                            42    -17    0    1000
                        </text>
                        
                        <text x="240" y="300" text-anchor="middle" fill="#cbd5e1" font-size="16" font-weight="bold">
                            ✅ PERFECT FOR:
                        </text>
                        <text x="100" y="330" fill="#e2e8f0" font-size="15">• Counting things</text>
                        <text x="100" y="355" fill="#e2e8f0" font-size="15">• Age: 16 years</text>
                        <text x="100" y="380" fill="#e2e8f0" font-size="15">• Items in cart: 5</text>
                        <text x="100" y="405" fill="#e2e8f0" font-size="15">• Score: 100 points</text>
                        <text x="100" y="430" fill="#e2e8f0" font-size="15">• Year: 2024</text>
                        
                        <rect x="80" y="450" width="320" height="130" fill="#1e3a5f" rx="10"/>
                        <text x="240" y="480" text-anchor="middle" fill="#60a5fa" font-size="16" font-weight="bold">
                            KEY FEATURES:
                        </text>
                        <text x="100" y="505" fill="#10b981" font-size="14">✓ No decimal point</text>
                        <text x="100" y="527" fill="#10b981" font-size="14">✓ Can be positive/negative</text>
                        <text x="100" y="549" fill="#10b981" font-size="14">✓ Unlimited size in Python!</text>
                        <text x="100" y="571" fill="#10b981" font-size="14">✓ Exact values, no rounding</text>
                        
                        <!-- RIGHT: FLOATS -->
                        <rect x="470" y="100" width="380" height="500" fill="#1e293b" stroke="#10b981" stroke-width="5" rx="15"/>
                        
                        <text x="660" y="145" text-anchor="middle" fill="#10b981" font-size="26" font-weight="bold">
                            💰 FLOATS (float)
                        </text>
                        <text x="660" y="175" text-anchor="middle" fill="#e2e8f0" font-size="18">
                            Decimal Numbers
                        </text>
                        
                        <rect x="500" y="200" width="320" height="70" fill="#1e3a3f" rx="10"/>
                        <text x="660" y="230" text-anchor="middle" fill="#34d399" font-size="16" font-weight="bold">
                            EXAMPLES:
                        </text>
                        <text x="660" y="255" text-anchor="middle" fill="white" font-size="22" font-family="monospace">
                            3.14    -0.5    10.0
                        </text>
                        
                        <text x="660" y="300" text-anchor="middle" fill="#cbd5e1" font-size="16" font-weight="bold">
                            ✅ PERFECT FOR:
                        </text>
                        <text x="520" y="330" fill="#e2e8f0" font-size="15">• Prices: $19.99</text>
                        <text x="520" y="355" fill="#e2e8f0" font-size="15">• Height: 5.6 feet</text>
                        <text x="520" y="380" fill="#e2e8f0" font-size="15">• Weight: 68.5 kg</text>
                        <text x="520" y="405" fill="#e2e8f0" font-size="15">• Temperature: 98.6°F</text>
                        <text x="520" y="430" fill="#e2e8f0" font-size="15">• Distance: 3.7 miles</text>
                        
                        <rect x="500" y="450" width="320" height="130" fill="#1e3a3f" rx="10"/>
                        <text x="660" y="480" text-anchor="middle" fill="#34d399" font-size="16" font-weight="bold">
                            KEY FEATURES:
                        </text>
                        <text x="520" y="505" fill="#10b981" font-size="14">✓ Has decimal point</text>
                        <text x="520" y="527" fill="#10b981" font-size="14">✓ Can be positive/negative</text>
                        <text x="520" y="549" fill="#f59e0b" font-size="14">⚠ Limited precision (~15 digits)</text>
                        <text x="520" y="571" fill="#f59e0b" font-size="14">⚠ May have rounding errors</text>
                        
                        <!-- Bottom Info -->
                        <rect x="50" y="615" width="800" height="25" fill="#1e293b" stroke="#818cf8" stroke-width="2" rx="8"/>
                        <text x="450" y="633" text-anchor="middle" fill="#818cf8" font-size="15" font-weight="bold">
                            💡 Python automatically chooses int or float based on the decimal point!
                        </text>
                    </svg>
                </div>

                <div class="info-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4 style="font-size: 19px;">How Python Decides: int or float?</h4>
                        <p style="font-size: 16px; margin-bottom: 12px;">
                            Python uses a simple rule: <strong>Does it have a decimal point?</strong>
                        </p>
                        <pre style="background: #000; color: #00ff00; padding: 18px; border-radius: 8px; font-size: 14px; line-height: 1.7;">
# Python looks at what you type:

x = 5        # No decimal point → int
y = 5.0      # Has decimal point → float

# Check the types:
print(type(x))   # &lt;class 'int'&gt;
print(type(y))   # &lt;class 'float'&gt;

# Even though 5 and 5.0 have the same VALUE,
# they're DIFFERENT TYPES!
print(x == y)    # True  (same value)
print(type(x) == type(y))  # False (different types!)</pre>
                        <p style="font-size: 15px; color: var(--text-secondary); margin-top: 12px;">
                            🎯 <strong>Pro Tip:</strong> The decimal point is the KEY! 
                            Even <code>5.0</code> is a float, not an int!
                        </p>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# EXPLORING PYTHON NUMBERS!

print("=" * 80)
print(" PYTHON NUMBERS - INTEGERS vs FLOATS")
print("=" * 80)
print()

# Creating integers
print("🔢 INTEGERS (Whole Numbers):")
print("-" * 80)
age = 16
students = 30
year = 2024
temperature = -5

print("age =", age, "→ type:", type(age))
print("students =", students, "→ type:", type(students))
print("year =", year, "→ type:", type(year))
print("temperature =", temperature, "→ type:", type(temperature))
print()

# Creating floats
print("💰 FLOATS (Decimal Numbers):")
print("-" * 80)
price = 19.99
height = 5.6
pi = 3.14159
celsius = -3.5

print("price =", price, "→ type:", type(price))
print("height =", height, "→ type:", type(height))
print("pi =", pi, "→ type:", type(pi))
print("celsius =", celsius, "→ type:", type(celsius))
print()

# The decimal point makes ALL the difference!
print("🎯 THE DECIMAL POINT MATTERS:")
print("-" * 80)
whole = 5
decimal = 5.0

print("whole = 5 →", type(whole))
print("decimal = 5.0 →", type(decimal))
print()
print("Same value?", whole == decimal)
print("Same type?", type(whole) == type(decimal))
print()

# Integers can be HUGE in Python!
print("📈 INTEGERS CAN BE UNLIMITED:")
print("-" * 80)
huge_number = 999999999999999999999999999999
print("Huge number:", huge_number)
print("Type:", type(huge_number))
print("Still an integer! Python handles it!")
print()

print("=" * 80)
print(" Try changing the numbers and see the types!")
print("=" * 80)`,
                explanation: `🚀 <strong>Number Types Exploration!</strong><br><br>

<strong>What You're Learning:</strong><br>
• <strong>Integers (int)</strong> - Whole numbers without decimals<br>
• <strong>Floats (float)</strong> - Numbers with decimal points<br>
• <strong>Type detection</strong> - Python decides based on decimal point<br>
• <strong>Negative numbers</strong> - Both types can be negative<br>
• <strong>Huge integers</strong> - Python handles unlimited size!<br><br>

<strong>Key Insights:</strong><br>
• <code>5</code> is int, but <code>5.0</code> is float - the decimal point decides!<br>
• Even though 5 == 5.0 (same value), they're DIFFERENT types<br>
• Integers are EXACT - no rounding errors<br>
• Floats can have decimals but may have precision limits<br><br>

<strong>Try This:</strong><br>
• Change <code>age = 16</code> to <code>age = 16.0</code> - what type now?<br>
• Try <code>huge_number = 123456789012345678901234567890</code><br>
• Create your own numbers and check their types!<br><br>

<strong>💡 Remember:</strong> The decimal point is THE deciding factor!<br>
Master this and you control how Python handles your numbers! 💪`
            }
        },

        {
            id: "integers-deep",
            title: "Integers - Complete Deep Dive",
            content: `
                <h3>🔢 Integers - Everything You Need to Know!</h3>
                
                <p style="font-size: 18px; line-height: 1.9; font-weight: 500;">
                    Integers are <strong>whole numbers</strong> with no decimal point. They're the most common
                    numbers in programming and can be positive, negative, or zero!
                </p>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">📊</div>
                        <h4 class="beginner-tip-title">Real-World Integer Examples!</h4>
                    </div>
                    <p style="font-size: 16px; color: var(--text-primary); margin-bottom: 10px;">
                        Integers are used for things you COUNT:
                    </p>
                    <ul style="margin-left: 20px; font-size: 16px; line-height: 1.8; color: var(--text-primary);">
                        <li>👥 <strong>People:</strong> 5 friends, 30 students, 1 teacher</li>
                        <li>🍎 <strong>Items:</strong> 3 apples, 12 eggs, 100 pages</li>
                        <li>⏰ <strong>Time units:</strong> 24 hours, 60 minutes, 7 days</li>
                        <li>🎮 <strong>Scores:</strong> 1000 points, 42 lives, level 15</li>
                        <li>📅 <strong>Dates:</strong> Year 2024, Day 15, Month 12</li>
                        <li>💯 <strong>Percentages:</strong> 95%, 100%, 0%</li>
                    </ul>
                </div>

                <div class="visual-container">
                    <h4 style="font-size: 20px; margin-bottom: 15px;">
                        📐 Integer Number Line - Understanding Positive & Negative
                    </h4>
                    <svg viewBox="0 0 950 300" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="950" height="300" fill="#0f172a"/>
                        
                        <text x="475" y="35" text-anchor="middle" fill="#818cf8" font-size="24" font-weight="bold">
                            Integer Number Line
                        </text>
                        
                        <!-- Number line -->
                        <line x1="75" y1="150" x2="875" y2="150" stroke="#cbd5e1" stroke-width="4"/>
                        
                        <!-- Arrows -->
                        <polygon points="70,150 85,145 85,155" fill="#cbd5e1"/>
                        <polygon points="880,150 865,145 865,155" fill="#cbd5e1"/>
                        
                        <!-- Tick marks and numbers -->
                        <!-- -5 -->
                        <line x1="155" y1="140" x2="155" y2="160" stroke="#f87171" stroke-width="3"/>
                        <text x="155" y="185" text-anchor="middle" fill="#f87171" font-size="20" font-weight="bold">-5</text>
                        <text x="155" y="210" text-anchor="middle" fill="#f87171" font-size="12">negative</text>
                        
                        <!-- -3 -->
                        <line x1="235" y1="145" x2="235" y2="155" stroke="#f87171" stroke-width="2"/>
                        <text x="235" y="185" text-anchor="middle" fill="#fca5a5" font-size="16">-3</text>
                        
                        <!-- -1 -->
                        <line x1="315" y1="145" x2="315" y2="155" stroke="#f87171" stroke-width="2"/>
                        <text x="315" y="185" text-anchor="middle" fill="#fca5a5" font-size="16">-1</text>
                        
                        <!-- 0 -->
                        <line x1="395" y1="135" x2="395" y2="165" stroke="#fbbf24" stroke-width="4"/>
                        <circle cx="395" cy="150" r="8" fill="#fbbf24"/>
                        <text x="395" y="185" text-anchor="middle" fill="#fbbf24" font-size="22" font-weight="bold">0</text>
                        <text x="395" y="210" text-anchor="middle" fill="#fbbf24" font-size="12">ZERO</text>
                        
                        <!-- 1 -->
                        <line x1="475" y1="145" x2="475" y2="155" stroke="#10b981" stroke-width="2"/>
                        <text x="475" y="185" text-anchor="middle" fill="#34d399" font-size="16">1</text>
                        
                        <!-- 3 -->
                        <line x1="555" y1="145" x2="555" y2="155" stroke="#10b981" stroke-width="2"/>
                        <text x="555" y="185" text-anchor="middle" fill="#34d399" font-size="16">3</text>
                        
                        <!-- 5 -->
                        <line x1="635" y1="140" x2="635" y2="160" stroke="#10b981" stroke-width="3"/>
                        <text x="635" y="185" text-anchor="middle" fill="#10b981" font-size="20" font-weight="bold">5</text>
                        <text x="635" y="210" text-anchor="middle" fill="#10b981" font-size="12">positive</text>
                        
                        <!-- 10 -->
                        <line x1="795" y1="140" x2="795" y2="160" stroke="#10b981" stroke-width="3"/>
                        <text x="795" y="185" text-anchor="middle" fill="#10b981" font-size="20" font-weight="bold">10</text>
                        
                        <!-- Labels -->
                        <text x="200" y="110" text-anchor="middle" fill="#f87171" font-size="16" font-weight="bold">
                            ← Negative integers
                        </text>
                        <text x="750" y="110" text-anchor="middle" fill="#10b981" font-size="16" font-weight="bold">
                            Positive integers →
                        </text>
                        
                        <!-- Bottom info -->
                        <rect x="100" y="240" width="750" height="45" fill="#1e293b" stroke="#818cf8" stroke-width="2" rx="8"/>
                        <text x="475" y="262" text-anchor="middle" fill="#e2e8f0" font-size="15">
                            💡 All integers are EXACT - no decimals, no rounding errors!
                        </text>
                        <text x="475" y="280" text-anchor="middle" fill="#cbd5e1" font-size="13">
                            Python can handle integers as large or small as your memory allows!
                        </text>
                    </svg>
                </div>

                <div class="step-guide">
                    <h4 style="color: var(--success); font-size: 20px; margin-bottom: 20px;">
                        🎯 Integer Operations - What You Can Do
                    </h4>
                    
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Creating Integers</h5>
                            <pre style="background: #000; color: #00ff00; padding: 18px; border-radius: 8px; font-size: 14px;">
# Direct assignment
age = 16
score = 1000
year = 2024

# Negative integers
debt = -50
temperature = -15

# Zero
count = 0

# Huge integers (Python handles it!)
big = 999999999999999999999
print(big)  # No problem!</pre>
                            <p style="color: var(--text-secondary); font-size: 14px; margin-top: 10px;">
                                ✅ Python has NO limit on integer size - only limited by your computer's memory!
                            </p>
                        </div>
                    </div>

                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Basic Math with Integers</h5>
                            <pre style="background: #000; color: #00ff00; padding: 18px; border-radius: 8px; font-size: 14px;">
a = 10
b = 3

# Addition & Subtraction (result: int)
print(a + b)   # 13
print(a - b)   # 7

# Multiplication (result: int)
print(a * b)   # 30

# Division (result: ALWAYS float!)
print(a / b)   # 3.3333... (float!)

# Integer Division (result: int)
print(a // b)  # 3 (drops decimal)

# Remainder (result: int)
print(a % b)   # 1

# Power (result: int)
print(a ** b)  # 1000</pre>
                        </div>
                    </div>

                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Integer Methods & Functions</h5>
                            <pre style="background: #000; color: #00ff00; padding: 18px; border-radius: 8px; font-size: 14px;">
# abs() - Absolute value
print(abs(-42))      # 42
print(abs(42))       # 42

# pow() - Power
print(pow(2, 10))    # 1024

# divmod() - Division AND remainder
quotient, remainder = divmod(17, 5)
print(quotient)      # 3
print(remainder)     # 2

# min() and max()
numbers = [5, 2, 8, 1, 9]
print(min(numbers))  # 1
print(max(numbers))  # 9

# sum() - Add them all
print(sum(numbers))  # 25</pre>
                        </div>
                    </div>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4 style="font-size: 19px;">Common Integer Mistakes - Avoid These!</h4>
                        <pre style="background: #1a1a1a; color: #ff6b6b; padding: 18px; border-radius: 8px; font-size: 14px; line-height: 1.8;">
# ❌ MISTAKE 1: Division always returns float!
result = 10 / 2
print(result)        # 5.0 (float, not int!)
print(type(result))  # &lt;class 'float'&gt;

# ✅ FIX: Use integer division if you want int
result = 10 // 2
print(result)        # 5 (int!)

# ❌ MISTAKE 2: Mixing strings and integers
age = 16
message = "I am " + age + " years old"  # ERROR!

# ✅ FIX: Convert int to string
message = "I am " + str(age) + " years old"  # Works!

# ❌ MISTAKE 3: Forgetting integer division
students = 25
groups = 4
per_group = students / groups
print(per_group)  # 6.25 - Can't have 0.25 of a person!

# ✅ FIX: Use integer division
per_group = students // groups
print(per_group)  # 6 people per group

# ❌ MISTAKE 4: Division by zero
result = 10 / 0  # ERROR! ZeroDivisionError

# ✅ FIX: Check before dividing
if b != 0:
    result = 10 / b
else:
    print("Cannot divide by zero!")</pre>
                        <p style="font-size: 15px; margin-top: 12px;">
                            💡 <strong>Remember:</strong> Division (/) ALWAYS returns a float, even for whole number results!
                        </p>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# INTEGER OPERATIONS PLAYGROUND!

print("=" * 80)
print(" COMPLETE INTEGER OPERATIONS DEMO")
print("=" * 80)
print()

# Basic integers
print("1️⃣ CREATING INTEGERS:")
print("-" * 80)
age = 16
students = 30
score = 1000
debt = -50
zero = 0

print("age =", age, type(age))
print("students =", students, type(students))
print("score =", score, type(score))
print("debt =", debt, type(debt))
print("zero =", zero, type(zero))
print()

# Math operations
print("2️⃣ MATH OPERATIONS:")
print("-" * 80)
a = 17
b = 5

print("a =", a, ", b =", b)
print()
print("Addition:       a + b =", a + b)
print("Subtraction:    a - b =", a - b)
print("Multiplication: a * b =", a * b)
print("Division:       a / b =", a / b, "← Notice: FLOAT!")
print("Int Division:   a // b =", a // b, "← Drops decimal")
print("Remainder:      a % b =", a % b, "← Modulo")
print("Power:          a ** b =", a ** b)
print()

# Useful functions
print("3️⃣ USEFUL FUNCTIONS:")
print("-" * 80)
numbers = [5, 2, 8, 1, 9, -3]

print("Numbers:", numbers)
print("sum():", sum(numbers))
print("min():", min(numbers))
print("max():", max(numbers))
print("abs(-42):", abs(-42))
print()

# divmod - get BOTH quotient and remainder
print("4️⃣ divmod() - Division AND Remainder:")
print("-" * 80)
total_candies = 23
kids = 4

candies_per_kid, leftover = divmod(total_candies, kids)
print("Total candies:", total_candies)
print("Number of kids:", kids)
print("Each kid gets:", candies_per_kid, "candies")
print("Leftover:", leftover, "candies")
print()

# Huge integers
print("5️⃣ HUGE INTEGERS (Python has no limit!):")
print("-" * 80)
huge = 123456789012345678901234567890
print("Huge number:", huge)
print("Type:", type(huge))
print("Python handles it perfectly!")
print()

print("=" * 80)
print(" Try changing numbers and explore!")
print("=" * 80)`,
                explanation: `🔢 <strong>INTEGER MASTERY!</strong><br><br>

<strong>What You're Learning:</strong><br>
• <strong>Creating integers</strong> - Positive, negative, zero<br>
• <strong>All math operations</strong> - +, -, *, /, //, %, **<br>
• <strong>Built-in functions</strong> - sum, min, max, abs<br>
• <strong>divmod()</strong> - Get both quotient AND remainder<br>
• <strong>Huge integers</strong> - Python has no size limit!<br><br>

<strong>Critical Insights:</strong><br>
• Division (/) ALWAYS returns float, even for 10/2 = 5.0<br>
• Integer division (//) drops the decimal part<br>
• Modulo (%) gives the remainder after division<br>
• abs() makes negative numbers positive<br>
• Python handles integers of ANY size!<br><br>

<strong>Real-World Example:</strong><br>
The divmod() example shows distributing candies:<br>
• 23 candies ÷ 4 kids = 5 each with 3 leftover<br>
• divmod(23, 4) returns both (5, 3) at once!<br><br>

<strong>Try This:</strong><br>
• Change a and b to different numbers<br>
• Try negative numbers in operations<br>
• Create your own huge integer!<br>
• Use divmod() to split pizza slices among friends!<br><br>

Integers are the foundation of programming - master them! 💪`
            }
        },

        {
            id: "floats-deep",
            title: "Floats - Complete Deep Dive",
            content: `
                <h3>💰 Floats - Mastering Decimal Numbers!</h3>
                
                <p style="font-size: 18px; line-height: 1.9; font-weight: 500;">
                    Floats (floating-point numbers) are numbers with <strong>decimal points</strong>.
                    They're essential for precision in measurements, money, and scientific calculations!
                </p>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">💵</div>
                        <h4 class="beginner-tip-title">Real-World Float Examples!</h4>
                    </div>
                    <p style="font-size: 16px; color: var(--text-primary); margin-bottom: 10px;">
                        Floats are used for things you MEASURE:
                    </p>
                    <ul style="margin-left: 20px; font-size: 16px; line-height: 1.8; color: var(--text-primary);">
                        <li>💰 <strong>Money:</strong> $19.99, $1.50, $0.99</li>
                        <li>📏 <strong>Measurements:</strong> 5.6 feet, 68.5 kg, 3.7 miles</li>
                        <li>🌡️ <strong>Temperature:</strong> 98.6°F, -3.5°C, 37.2°C</li>
                        <li>⏱️ <strong>Time:</strong> 3.5 hours, 2.75 seconds</li>
                        <li>📊 <strong>Percentages:</strong> 95.5%, 3.14%, 0.001%</li>
                        <li>🔬 <strong>Scientific:</strong> 3.14159 (pi), 2.71828 (e)</li>
                    </ul>
                </div>

                <div class="visual-container">
                    <h4 style="font-size: 20px; margin-bottom: 15px;">
                        🎯 Float Anatomy - Understanding Decimal Numbers
                    </h4>
                    <svg viewBox="0 0 900 400" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="900" height="400" fill="#0f172a"/>
                        
                        <text x="450" y="35" text-anchor="middle" fill="#818cf8" font-size="26" font-weight="bold">
                            Anatomy of a Float: 123.456
                        </text>
                        
                        <!-- The number broken down -->
                        <rect x="150" y="80" width="600" height="180" fill="#1e293b" stroke="#10b981" stroke-width="4" rx="15"/>
                        
                        <!-- Integer part -->
                        <text x="280" y="135" text-anchor="middle" fill="#3b82f6" font-size="80" font-weight="bold" font-family="monospace">123</text>
                        <text x="280" y="170" text-anchor="middle" fill="#3b82f6" font-size="16" font-weight="bold">INTEGER PART</text>
                        <text x="280" y="190" text-anchor="middle" fill="#cbd5e1" font-size="13">(Whole number)</text>
                        <rect x="200" y="210" width="160" height="35" fill="#1e3a5f" rx="8"/>
                        <text x="280" y="233" text-anchor="middle" fill="#60a5fa" font-size="13">Before decimal</text>
                        
                        <!-- Decimal point -->
                        <text x="400" y="135" text-anchor="middle" fill="#f59e0b" font-size="80" font-weight="bold" font-family="monospace">.</text>
                        <text x="400" y="170" text-anchor="middle" fill="#f59e0b" font-size="16" font-weight="bold">DECIMAL POINT</text>
                        <text x="400" y="190" text-anchor="middle" fill="#cbd5e1" font-size="13">(The separator)</text>
                        <rect x="360" y="210" width="80" height="35" fill="#4a2f1a" rx="8"/>
                        <text x="400" y="233" text-anchor="middle" fill="#fbbf24" font-size="13">Critical!</text>
                        
                        <!-- Fractional part -->
                        <text x="550" y="135" text-anchor="middle" fill="#10b981" font-size="80" font-weight="bold" font-family="monospace">456</text>
                        <text x="550" y="170" text-anchor="middle" fill="#10b981" font-size="16" font-weight="bold">FRACTIONAL PART</text>
                        <text x="550" y="190" text-anchor="middle" fill="#cbd5e1" font-size="13">(Decimal places)</text>
                        <rect x="470" y="210" width="160" height="35" fill="#1e3a3f" rx="8"/>
                        <text x="550" y="233" text-anchor="middle" fill="#34d399" font-size="13">After decimal</text>
                        
                        <!-- Examples section -->
                        <rect x="50" y="290" width="800" height="90" fill="#1e293b" stroke="#818cf8" stroke-width="3" rx="12"/>
                        <text x="450" y="320" text-anchor="middle" fill="#818cf8" font-size="18" font-weight="bold">
                            💡 More Float Examples:
                        </text>
                        <text x="200" y="350" text-anchor="middle" fill="#e2e8f0" font-size="16">
                            <tspan fill="#3b82f6">19</tspan><tspan fill="#f59e0b">.</tspan><tspan fill="#10b981">99</tspan>
                            <tspan fill="#cbd5e1"> (price)</tspan>
                        </text>
                        <text x="450" y="350" text-anchor="middle" fill="#e2e8f0" font-size="16">
                            <tspan fill="#3b82f6">3</tspan><tspan fill="#f59e0b">.</tspan><tspan fill="#10b981">14159</tspan>
                            <tspan fill="#cbd5e1"> (pi)</tspan>
                        </text>
                        <text x="700" y="350" text-anchor="middle" fill="#e2e8f0" font-size="16">
                            <tspan fill="#3b82f6">-0</tspan><tspan fill="#f59e0b">.</tspan><tspan fill="#10b981">5</tspan>
                            <tspan fill="#cbd5e1"> (negative)</tspan>
                        </text>
                        <text x="450" y="375" text-anchor="middle" fill="#cbd5e1" font-size="13" style="font-style: italic;">
                            Even 5.0 is a float - the decimal point makes ALL the difference!
                        </text>
                    </svg>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4 style="font-size: 19px;">Float Precision Warnings - CRITICAL TO UNDERSTAND!</h4>
                        <p style="font-size: 16px; margin-bottom: 12px;">
                            Floats have <strong>limited precision</strong> (~15-17 decimal digits). This can cause surprising results!
                        </p>
                        <pre style="background: #1a1a1a; color: #ff6b6b; padding: 18px; border-radius: 8px; font-size: 14px; line-height: 1.8;">
# ⚠️ WARNING 1: Rounding errors with decimals
result = 0.1 + 0.2
print(result)  # 0.30000000000000004 (NOT exactly 0.3!)

# Why? Computers store floats in binary, causing tiny errors

# ⚠️ WARNING 2: Comparing floats directly can fail
a = 0.1 + 0.2
b = 0.3
print(a == b)  # False! (Due to precision error)

# ✅ SOLUTION: Use round() or check "close enough"
print(round(a, 2) == round(b, 2))  # True
# OR
difference = abs(a - b)
print(difference < 0.0001)  # True (close enough!)

# ⚠️ WARNING 3: Money calculations need special care
price = 19.99
quantity = 3
total = price * quantity
print(total)  # 59.97000000000001 (rounding error!)

# ✅ SOLUTION: Use round() for money
total = round(price * quantity, 2)
print(total)  # 59.97 (correct!)</pre>
                        <p style="font-size: 15px; margin-top: 12px;">
                            💡 <strong>Pro Tip:</strong> For money calculations, ALWAYS use <code>round(value, 2)</code> to get 2 decimal places!
                        </p>
                    </div>
                </div>

                <div class="step-guide">
                    <h4 style="color: var(--success); font-size: 20px; margin-bottom: 20px;">
                        🎯 Working with Floats - Best Practices
                    </h4>
                    
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Creating Floats</h5>
                            <pre style="background: #000; color: #00ff00; padding: 18px; border-radius: 8px; font-size: 14px;">
# With decimal point
price = 19.99
height = 5.6
temperature = -3.5

# From integer (adds .0)
amount = float(10)  # 10.0

# Scientific notation
big = 1.5e6      # 1500000.0 (1.5 × 10⁶)
small = 2.5e-4   # 0.00025 (2.5 × 10⁻⁴)

print(price, type(price))    # 19.99 &lt;class 'float'&gt;</pre>
                        </div>
                    </div>

                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Rounding Floats</h5>
                            <pre style="background: #000; color: #00ff00; padding: 18px; border-radius: 8px; font-size: 14px;">
# round(number, decimals)
pi = 3.14159265359

print(round(pi))      # 3 (no decimals)
print(round(pi, 2))   # 3.14 (2 decimals)
print(round(pi, 4))   # 3.1416 (4 decimals)

# For money - always 2 decimals!
price = 19.997
final_price = round(price, 2)
print(final_price)  # 19.00</pre>
                        </div>
                    </div>

                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Float Formatting for Display</h5>
                            <pre style="background: #000; color: #00ff00; padding: 18px; border-radius: 8px; font-size: 14px;">
price = 19.99

# Method 1: format()
print("Price: " + "{:.2f}".format(price))  # Price: 19.99

# Method 2: f-string (Python 3.6+) 
# Note: Use string concatenation for Skulpt compatibility
formatted = "Price: " + str(round(price, 2))
print(formatted)

# For percentages
percent = 0.8567
print("Score: " + str(round(percent * 100, 1)) + "%")  # Score: 85.7%</pre>
                        </div>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# FLOAT OPERATIONS PLAYGROUND!

print("=" * 80)
print(" COMPLETE FLOAT OPERATIONS DEMO")
print("=" * 80)
print()

# Creating floats
print("1️⃣ CREATING FLOATS:")
print("-" * 80)
price = 19.99
height = 5.6
pi = 3.14159
negative = -0.5

print("price =", price, type(price))
print("height =", height, type(height))
print("pi =", pi, type(pi))
print("negative =", negative, type(negative))
print()

# Float math
print("2️⃣ FLOAT MATH:")
print("-" * 80)
a = 10.5
b = 3.2

print("a =", a, ", b =", b)
print("Addition:       a + b =", a + b)
print("Subtraction:    a - b =", a - b)
print("Multiplication: a * b =", a * b)
print("Division:       a / b =", a / b)
print()

# The precision problem!
print("3️⃣ FLOAT PRECISION ISSUE:")
print("-" * 80)
result = 0.1 + 0.2
print("0.1 + 0.2 =", result)
print("Expected: 0.3, Got:", result)
print("Equal to 0.3?", result == 0.3)
print()

# Rounding
print("4️⃣ ROUNDING FLOATS:")
print("-" * 80)
number = 3.14159265359

print("Original:", number)
print("round(number):", round(number))
print("round(number, 2):", round(number, 2))
print("round(number, 4):", round(number, 4))
print()

# Money calculation
print("5️⃣ MONEY CALCULATION (IMPORTANT!):")
print("-" * 80)
item_price = 19.99
quantity = 3

total = item_price * quantity
print("Price:", item_price)
print("Quantity:", quantity)
print("Total (raw):", total)
print("Total (rounded):", round(total, 2), "← Always round money!")
print()

# Scientific notation
print("6️⃣ SCIENTIFIC NOTATION:")
print("-" * 80)
big_number = 1.5e6      # 1.5 million
small_number = 2.5e-4   # 0.00025

print("1.5e6 =", big_number)
print("2.5e-4 =", small_number)
print()

print("=" * 80)
print(" Try changing values and explore float behavior!")
print("=" * 80)`,
                explanation: `💰 <strong>FLOAT MASTERY!</strong><br><br>

<strong>What You're Learning:</strong><br>
• <strong>Creating floats</strong> - Must have decimal point<br>
• <strong>Float math</strong> - Works like integers<br>
• <strong>Precision issues</strong> - 0.1 + 0.2 ≠ 0.3 exactly!<br>
• <strong>Rounding</strong> - Control decimal places<br>
• <strong>Money handling</strong> - ALWAYS round to 2 decimals<br>
• <strong>Scientific notation</strong> - For very large/small numbers<br><br>

<strong>Critical Insights:</strong><br>
• Floats have precision limits (~15-17 digits)<br>
• Tiny errors occur due to binary representation<br>
• 0.1 + 0.2 gives 0.30000000000000004 (not exactly 0.3!)<br>
• For money, ALWAYS use round(value, 2)<br>
• Never compare floats with == directly<br><br>

<strong>Real-World Example:</strong><br>
Money calculation shows why rounding matters:<br>
• $19.99 × 3 = 59.97000000000001 (raw)<br>
• round(result, 2) = 59.97 (correct!)<br><br>

<strong>Try This:</strong><br>
• Calculate 0.1 + 0.1 + 0.1 - is it exactly 0.3?<br>
• Try different rounding values<br>
• Create large numbers with e notation (1e10)<br>
• Calculate prices with tax (multiply then round!)< br><br>

Understanding float precision is crucial for real programs! 💪`
            }
        }

// PART 2 - ADDITIONAL COMPREHENSIVE SECTIONS FOR NUMBERS.JS

        ,{
            id: "int-vs-float-battle",
            title: "Integer vs Float - The Ultimate Comparison",
            content: `
                <h3>⚔️ Integer vs Float - When to Use Which?</h3>
                
                <p style="font-size: 18px; line-height: 1.9; font-weight: 500;">
                    Choosing between int and float is CRITICAL! The wrong choice can cause bugs,
                    performance issues, or incorrect results. Let's master this!
                </p>

                <div class="visual-container">
                    <h4 style="font-size: 20px; margin-bottom: 15px;">
                        ⚖️ Integer vs Float - Complete Comparison
                    </h4>
                    <svg viewBox="0 0 1000 700" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="1000" height="700" fill="#0f172a"/>
                        
                        <text x="500" y="35" text-anchor="middle" fill="#818cf8" font-size="28" font-weight="bold">
                            INTEGER vs FLOAT - The Complete Comparison
                        </text>
                        <text x="500" y="65" text-anchor="middle" fill="#cbd5e1" font-size="16">
                            Master when to use each type!
                        </text>
                        
                        <!-- Header Row -->
                        <rect x="50" y="90" width="280" height="50" fill="#3b82f6" rx="10"/>
                        <text x="190" y="123" text-anchor="middle" fill="white" font-size="22" font-weight="bold">
                            🔢 INTEGER
                        </text>
                        
                        <rect x="360" y="90" width="280" height="50" fill="#6b7280" rx="10"/>
                        <text x="500" y="123" text-anchor="middle" fill="white" font-size="20" font-weight="bold">
                            CRITERIA
                        </text>
                        
                        <rect x="670" y="90" width="280" height="50" fill="#10b981" rx="10"/>
                        <text x="810" y="123" text-anchor="middle" fill="white" font-size="22" font-weight="bold">
                            💰 FLOAT
                        </text>
                        
                        <!-- Row 1: Decimal Point -->
                        <rect x="50" y="150" width="280" height="60" fill="#1e293b" stroke="#3b82f6" stroke-width="2" rx="8"/>
                        <text x="190" y="185" text-anchor="middle" fill="#e2e8f0" font-size="16" font-weight="bold">
                            NO decimal point
                        </text>
                        
                        <rect x="360" y="150" width="280" height="60" fill="#374151" rx="8"/>
                        <text x="500" y="185" text-anchor="middle" fill="white" font-size="16">
                            Decimal Point?
                        </text>
                        
                        <rect x="670" y="150" width="280" height="60" fill="#1e293b" stroke="#10b981" stroke-width="2" rx="8"/>
                        <text x="810" y="185" text-anchor="middle" fill="#e2e8f0" font-size="16" font-weight="bold">
                            HAS decimal point
                        </text>
                        
                        <!-- Row 2: Precision -->
                        <rect x="50" y="220" width="280" height="60" fill="#1e293b" stroke="#3b82f6" stroke-width="2" rx="8"/>
                        <text x="190" y="248" text-anchor="middle" fill="#10b981" font-size="15" font-weight="bold">
                            ✓ EXACT values
                        </text>
                        <text x="190" y="265" text-anchor="middle" fill="#cbd5e1" font-size="13">
                            No rounding errors
                        </text>
                        
                        <rect x="360" y="220" width="280" height="60" fill="#374151" rx="8"/>
                        <text x="500" y="255" text-anchor="middle" fill="white" font-size="16">
                            Precision?
                        </text>
                        
                        <rect x="670" y="220" width="280" height="60" fill="#1e293b" stroke="#10b981" stroke-width="2" rx="8"/>
                        <text x="810" y="248" text-anchor="middle" fill="#f59e0b" font-size="15" font-weight="bold">
                            ⚠ ~15-17 digits
                        </text>
                        <text x="810" y="265" text-anchor="middle" fill="#cbd5e1" font-size="13">
                            May have tiny errors
                        </text>
                        
                        <!-- Row 3: Size Limit -->
                        <rect x="50" y="290" width="280" height="60" fill="#1e293b" stroke="#3b82f6" stroke-width="2" rx="8"/>
                        <text x="190" y="318" text-anchor="middle" fill="#10b981" font-size="15" font-weight="bold">
                            ✓ UNLIMITED
                        </text>
                        <text x="190" y="335" text-anchor="middle" fill="#cbd5e1" font-size="13">
                            Any size in Python!
                        </text>
                        
                        <rect x="360" y="290" width="280" height="60" fill="#374151" rx="8"/>
                        <text x="500" y="325" text-anchor="middle" fill="white" font-size="16">
                            Size Limit?
                        </text>
                        
                        <rect x="670" y="290" width="280" height="60" fill="#1e293b" stroke="#10b981" stroke-width="2" rx="8"/>
                        <text x="810" y="318" text-anchor="middle" fill="#f59e0b" font-size="15" font-weight="bold">
                            ⚠ Limited range
                        </text>
                        <text x="810" y="335" text-anchor="middle" fill="#cbd5e1" font-size="13">
                            ~10^308 max
                        </text>
                        
                        <!-- Row 4: Use For -->
                        <rect x="50" y="360" width="280" height="80" fill="#1e293b" stroke="#3b82f6" stroke-width="2" rx="8"/>
                        <text x="190" y="385" text-anchor="middle" fill="#3b82f6" font-size="14" font-weight="bold">
                            COUNTING things:
                        </text>
                        <text x="190" y="405" text-anchor="middle" fill="#cbd5e1" font-size="13">
                            • People, items, ages
                        </text>
                        <text x="190" y="423" text-anchor="middle" fill="#cbd5e1" font-size="13">
                            • Years, days, scores
                        </text>
                        
                        <rect x="360" y="360" width="280" height="80" fill="#374151" rx="8"/>
                        <text x="500" y="405" text-anchor="middle" fill="white" font-size="16">
                            Best Used For?
                        </text>
                        
                        <rect x="670" y="360" width="280" height="80" fill="#1e293b" stroke="#10b981" stroke-width="2" rx="8"/>
                        <text x="810" y="385" text-anchor="middle" fill="#10b981" font-size="14" font-weight="bold">
                            MEASURING things:
                        </text>
                        <text x="810" y="405" text-anchor="middle" fill="#cbd5e1" font-size="13">
                            • Prices, weights, heights
                        </text>
                        <text x="810" y="423" text-anchor="middle" fill="#cbd5e1" font-size="13">
                            • Distances, temperatures
                        </text>
                        
                        <!-- Row 5: Division Result -->
                        <rect x="50" y="450" width="280" height="70" fill="#1e293b" stroke="#3b82f6" stroke-width="2" rx="8"/>
                        <text x="190" y="478" text-anchor="middle" fill="#3b82f6" font-size="15" font-weight="bold">
                            10 // 3 = 3
                        </text>
                        <text x="190" y="498" text-anchor="middle" fill="#cbd5e1" font-size="13">
                            Integer division: //
                        </text>
                        
                        <rect x="360" y="450" width="280" height="70" fill="#374151" rx="8"/>
                        <text x="500" y="490" text-anchor="middle" fill="white" font-size="16">
                            Division?
                        </text>
                        
                        <rect x="670" y="450" width="280" height="70" fill="#1e293b" stroke="#10b981" stroke-width="2" rx="8"/>
                        <text x="810" y="478" text-anchor="middle" fill="#10b981" font-size="15" font-weight="bold">
                            10 / 3 = 3.333...
                        </text>
                        <text x="810" y="498" text-anchor="middle" fill="#cbd5e1" font-size="13">
                            Division: /
                        </text>
                        
                        <!-- Row 6: Memory -->
                        <rect x="50" y="530" width="280" height="60" fill="#1e293b" stroke="#3b82f6" stroke-width="2" rx="8"/>
                        <text x="190" y="558" text-anchor="middle" fill="#10b981" font-size="15" font-weight="bold">
                            ✓ Less memory
                        </text>
                        <text x="190" y="575" text-anchor="middle" fill="#cbd5e1" font-size="13">
                            More efficient
                        </text>
                        
                        <rect x="360" y="530" width="280" height="60" fill="#374151" rx="8"/>
                        <text x="500" y="565" text-anchor="middle" fill="white" font-size="16">
                            Memory?
                        </text>
                        
                        <rect x="670" y="530" width="280" height="60" fill="#1e293b" stroke="#10b981" stroke-width="2" rx="8"/>
                        <text x="810" y="558" text-anchor="middle" fill="#f59e0b" font-size="15" font-weight="bold">
                            ⚠ More memory
                        </text>
                        <text x="810" y="575" text-anchor="middle" fill="#cbd5e1" font-size="13">
                            8 bytes typically
                        </text>
                        
                        <!-- Bottom recommendation -->
                        <rect x="50" y="610" width="900" height="70" fill="#1e293b" stroke="#818cf8" stroke-width="3" rx="12"/>
                        <text x="500" y="640" text-anchor="middle" fill="#818cf8" font-size="18" font-weight="bold">
                            💡 GOLDEN RULE:
                        </text>
                        <text x="500" y="665" text-anchor="middle" fill="#e2e8f0" font-size="16">
                            Use INTEGER for counting whole things | Use FLOAT for measuring precise values
                        </text>
                    </svg>
                </div>

                <div class="info-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4 style="font-size: 19px;">Decision Tree: Which Type Should I Use?</h4>
                        <pre style="background: #000; color: #00ff00; padding: 18px; border-radius: 8px; font-size: 14px; line-height: 1.8;">
# Quick decision guide:

# ✅ USE INTEGER when:
age = 16                    # Counting years
students = 30               # Counting people
items_in_cart = 5           # Counting things
year = 2024                 # Whole year number
score = 100                 # Points/scores

# ✅ USE FLOAT when:
price = 19.99               # Money (has cents)
height = 5.6                # Measurements
temperature = 98.6          # Precise readings
distance = 3.7              # Distances
percentage = 85.5           # Percentages with decimals

# ⚠️ CAREFUL with:
# Division ALWAYS returns float!
result = 10 / 2  # 5.0 (float, not int!)

# If you need int, use integer division:
result = 10 // 2  # 5 (int!)</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# INTEGER vs FLOAT - WHEN TO USE WHICH?

print("=" * 80)
print(" INTEGER vs FLOAT - PRACTICAL EXAMPLES")
print("=" * 80)
print()

# Scenario 1: Counting students
print("📚 SCENARIO 1: Counting Students")
print("-" * 80)
students = 30  # Use INTEGER (counting people)
print("Number of students:", students, type(students))
print("Why INTEGER? We're COUNTING whole people!")
print()

# Scenario 2: Student height
print("📏 SCENARIO 2: Student Height")
print("-" * 80)
height = 5.6  # Use FLOAT (measuring)
print("Height in feet:", height, type(height))
print("Why FLOAT? We're MEASURING with decimals!")
print()

# Scenario 3: Calculating price
print("💰 SCENARIO 3: Shopping")
print("-" * 80)
item_price = 19.99  # FLOAT (money has cents)
quantity = 3        # INTEGER (counting items)
total = item_price * quantity

print("Item price:", item_price, type(item_price))
print("Quantity:", quantity, type(quantity))
print("Total:", total, type(total))
print("Rounded total:", round(total, 2))
print()

# Scenario 4: Division surprise!
print("⚠️ SCENARIO 4: Division Type Change")
print("-" * 80)
a = 10  # INTEGER
b = 2   # INTEGER

result_div = a / b      # Regular division
result_int_div = a // b # Integer division

print("a =", a, type(a))
print("b =", b, type(b))
print()
print("a / b =", result_div, type(result_div), "← FLOAT!")
print("a // b =", result_int_div, type(result_int_div), "← INTEGER!")
print()

# Scenario 5: Age calculation
print("🎂 SCENARIO 5: Age Calculation")
print("-" * 80)
birth_year = 2008  # INTEGER
current_year = 2024  # INTEGER
age = current_year - birth_year  # INTEGER result

print("Birth year:", birth_year)
print("Current year:", current_year)
print("Age:", age, type(age))
print("Why INTEGER? Age in years is a whole number!")
print()

print("=" * 80)
print(" 💡 KEY TAKEAWAY:")
print(" Use INT for counting | Use FLOAT for measuring!")
print("=" * 80)`,
                explanation: `⚔️ <strong>INT vs FLOAT MASTERY!</strong><br><br>

<strong>What You're Learning:</strong><br>
• <strong>When to use INTEGER</strong> - Counting discrete things<br>
• <strong>When to use FLOAT</strong> - Measuring continuous values<br>
• <strong>Type preservation</strong> - Operations keep or change type<br>
• <strong>Division surprise</strong> - / always gives float!<br>
• <strong>Real scenarios</strong> - Practical decision making<br><br>

<strong>Critical Rules:</strong><br>
1. <strong>Counting people/things</strong> → INTEGER<br>
2. <strong>Money/measurements</strong> → FLOAT<br>
3. <strong>Division (/)</strong> → ALWAYS returns float<br>
4. <strong>Integer division (//)</strong> → Returns integer<br>
5. <strong>When in doubt</strong> → Ask "Can this be a fraction?"<br><br>

<strong>Real-World Examples:</strong><br>
• Students: 30 (can't have 30.5 students!) → INTEGER<br>
• Height: 5.6 feet (can be 5.6 or 5.7) → FLOAT<br>
• Price: $19.99 (has cents) → FLOAT<br>
• Age: 16 years (whole years) → INTEGER<br><br>

<strong>The Division Trap:</strong><br>
Even 10 / 2 = 5.0 (float!)<br>
Use 10 // 2 = 5 if you need integer!<br><br>

Master this and you'll never choose the wrong type! 💪`
            }
        }

        ,{
            id: "division-mastery",
            title: "Division Types - Complete Guide",
            content: `
                <h3>➗ Division in Python - All Types Explained!</h3>
                
                <p style="font-size: 18px; line-height: 1.9; font-weight: 500;">
                    Python has THREE different division operations! Understanding them is CRITICAL
                    for writing correct programs. Let's master all three!
                </p>

                <div class="visual-container">
                    <h4 style="font-size: 20px; margin-bottom: 15px;">
                        🔍 The Three Division Types in Python
                    </h4>
                    <svg viewBox="0 0 950 550" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="950" height="550" fill="#0f172a"/>
                        
                        <text x="475" y="40" text-anchor="middle" fill="#818cf8" font-size="28" font-weight="bold">
                            The 3 Types of Division in Python
                        </text>
                        
                        <!-- Division 1: Regular -->
                        <rect x="50" y="80" width="280" height="200" fill="#1e293b" stroke="#3b82f6" stroke-width="4" rx="15"/>
                        <text x="190" y="120" text-anchor="middle" fill="#3b82f6" font-size="22" font-weight="bold">
                            / Regular Division
                        </text>
                        <text x="190" y="145" text-anchor="middle" fill="#e2e8f0" font-size="16">
                            ALWAYS returns float
                        </text>
                        
                        <rect x="80" y="165" width="220" height="90" fill="#1e3a5f" rx="10"/>
                        <text x="190" y="195" text-anchor="middle" fill="white" font-size="18" font-family="monospace">
                            17 / 5 = 3.4
                        </text>
                        <text x="190" y="220" text-anchor="middle" fill="#60a5fa" font-size="14">
                            Result: 3.4 (float)
                        </text>
                        <text x="190" y="240" text-anchor="middle" fill="#cbd5e1" font-size="13">
                            Includes decimals
                        </text>
                        
                        <!-- Division 2: Integer -->
                        <rect x="335" y="80" width="280" height="200" fill="#1e293b" stroke="#10b981" stroke-width="4" rx="15"/>
                        <text x="475" y="120" text-anchor="middle" fill="#10b981" font-size="22" font-weight="bold">
                            // Integer Division
                        </text>
                        <text x="475" y="145" text-anchor="middle" fill="#e2e8f0" font-size="16">
                            Returns integer
                        </text>
                        
                        <rect x="365" y="165" width="220" height="90" fill="#1e3a3f" rx="10"/>
                        <text x="475" y="195" text-anchor="middle" fill="white" font-size="18" font-family="monospace">
                            17 // 5 = 3
                        </text>
                        <text x="475" y="220" text-anchor="middle" fill="#34d399" font-size="14">
                            Result: 3 (int)
                        </text>
                        <text x="475" y="240" text-anchor="middle" fill="#cbd5e1" font-size="13">
                            Drops decimal part
                        </text>
                        
                        <!-- Division 3: Modulo -->
                        <rect x="620" y="80" width="280" height="200" fill="#1e293b" stroke="#f59e0b" stroke-width="4" rx="15"/>
                        <text x="760" y="120" text-anchor="middle" fill="#f59e0b" font-size="22" font-weight="bold">
                            % Modulo/Remainder
                        </text>
                        <text x="760" y="145" text-anchor="middle" fill="#e2e8f0" font-size="16">
                            Returns remainder
                        </text>
                        
                        <rect x="650" y="165" width="220" height="90" fill="#3a2f1e" rx="10"/>
                        <text x="760" y="195" text-anchor="middle" fill="white" font-size="18" font-family="monospace">
                            17 % 5 = 2
                        </text>
                        <text x="760" y="220" text-anchor="middle" fill="#fbbf24" font-size="14">
                            Result: 2 (int)
                        </text>
                        <text x="760" y="240" text-anchor="middle" fill="#cbd5e1" font-size="13">
                            What's left over
                        </text>
                        
                        <!-- Visual division example -->
                        <rect x="50" y="300" width="850" height="230" fill="#1e293b" stroke="#818cf8" stroke-width="3" rx="15"/>
                        <text x="475" y="335" text-anchor="middle" fill="#818cf8" font-size="20" font-weight="bold">
                            📊 Visual Example: 17 ÷ 5
                        </text>
                        
                        <!-- Pizza slices -->
                        <text x="100" y="370" fill="#e2e8f0" font-size="15">
                            17 pizza slices ÷ 5 people:
                        </text>
                        
                        <text x="120" y="400" fill="#3b82f6" font-size="14" font-weight="bold">
                            / Regular: 17 / 5 = 3.4
                        </text>
                        <text x="140" y="420" fill="#cbd5e1" font-size="13">
                            Each person gets 3.4 slices
                        </text>
                        <text x="140" y="438" fill="#94a3b8" font-size="12">
                            (Not practical - can't cut slices!)
                        </text>
                        
                        <text x="430" y="400" fill="#10b981" font-size="14" font-weight="bold">
                            // Integer: 17 // 5 = 3
                        </text>
                        <text x="450" y="420" fill="#cbd5e1" font-size="13">
                            Each person gets 3 whole slices
                        </text>
                        <text x="450" y="438" fill="#94a3b8" font-size="12">
                            (What they actually get)
                        </text>
                        
                        <text x="690" y="400" fill="#f59e0b" font-size="14" font-weight="bold">
                            % Modulo: 17 % 5 = 2
                        </text>
                        <text x="710" y="420" fill="#cbd5e1" font-size="13">
                            2 slices left over
                        </text>
                        <text x="710" y="438" fill="#94a3b8" font-size="12">
                            (Remainder/extra slices)
                        </text>
                        
                        <!-- Formula -->
                        <rect x="100" y="460" width="750" height="50" fill="#0f172a" stroke="#60a5fa" stroke-width="2" rx="10"/>
                        <text x="475" y="490" text-anchor="middle" fill="#60a5fa" font-size="16" font-weight="bold">
                            💡 Formula: 17 = (5 × 3) + 2  →  dividend = (divisor × quotient) + remainder
                        </text>
                    </svg>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4 style="font-size: 19px;">Division Gotchas - Common Mistakes!</h4>
                        <pre style="background: #1a1a1a; color: #ff6b6b; padding: 18px; border-radius: 8px; font-size: 14px; line-height: 1.8;">
# ❌ GOTCHA 1: Thinking / returns int for whole results
result = 10 / 2
print(result)        # 5.0 (FLOAT, not int!)
print(type(result))  # &lt;class 'float'&gt;

# ✅ FIX: Use // for integer result
result = 10 // 2
print(result)        # 5 (int!)

# ❌ GOTCHA 2: Negative number floor division
result = -17 // 5
print(result)  # -4 (NOT -3!)
# Python rounds DOWN (towards negative infinity)
# -17 / 5 = -3.4 → rounds down to -4

# ❌ GOTCHA 3: Modulo with negatives
result = -17 % 5
print(result)  # 3 (NOT -2!)
# Sign matches the divisor (5 is positive)

# ❌ GOTCHA 4: Division by zero
result = 10 / 0  # ERROR! ZeroDivisionError

# ✅ FIX: Always check before dividing
divisor = 0
if divisor != 0:
    result = 10 / divisor
else:
    print("Cannot divide by zero!")</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# DIVISION TYPES - COMPLETE DEMO!

print("=" * 80)
print(" ALL THREE DIVISION TYPES IN PYTHON")
print("=" * 80)
print()

# Setup
dividend = 17
divisor = 5

print("📊 DIVIDING", dividend, "by", divisor)
print("-" * 80)
print()

# Type 1: Regular division
print("1️⃣ REGULAR DIVISION (/):")
print("-" * 40)
result = dividend / divisor
print(dividend, "/", divisor, "=", result)
print("Type:", type(result))
print("Always returns float!")
print()

# Type 2: Integer division
print("2️⃣ INTEGER DIVISION (//):")
print("-" * 40)
result = dividend // divisor
print(dividend, "//", divisor, "=", result)
print("Type:", type(result))
print("Drops the decimal part!")
print()

# Type 3: Modulo (remainder)
print("3️⃣ MODULO/REMAINDER (%):")
print("-" * 40)
result = dividend % divisor
print(dividend, "%", divisor, "=", result)
print("Type:", type(result))
print("What's left over!")
print()

# Verification formula
print("🔍 VERIFICATION:")
print("-" * 40)
quotient = dividend // divisor
remainder = dividend % divisor
check = (divisor * quotient) + remainder

print("Formula:", dividend, "= (" + str(divisor), "×", str(quotient) + ") +", remainder)
print("Check:", str(divisor), "×", str(quotient), "+", remainder, "=", check)
print("Correct?", check == dividend)
print()

# Real-world example
print("🍕 REAL-WORLD: Sharing Pizza")
print("-" * 40)
total_slices = 17
people = 5

slices_per_person = total_slices // people
leftover_slices = total_slices % people

print("Total slices:", total_slices)
print("Number of people:", people)
print("Each person gets:", slices_per_person, "slices")
print("Leftover slices:", leftover_slices)
print()

# The GOTCHA with negative numbers
print("⚠️ GOTCHA: Negative Numbers")
print("-" * 40)
print("-17 // 5 =", -17 // 5, "← Rounds DOWN to -4")
print("-17 % 5 =", -17 % 5, "← Result: 3")
print()

print("=" * 80)
print(" Master all 3 division types for powerful programming!")
print("=" * 80)`,
                explanation: `➗ <strong>DIVISION MASTERY!</strong><br><br>

<strong>The Three Types:</strong><br>
1. <strong>/ Regular</strong> - Gives full decimal answer (ALWAYS float)<br>
2. <strong>// Integer</strong> - Gives whole number part (drops decimal)<br>
3. <strong>% Modulo</strong> - Gives remainder (what's left over)<br><br>

<strong>When to Use Each:</strong><br>
• <strong>Use /</strong> when you need the precise answer: 17/5 = 3.4<br>
• <strong>Use //</strong> when you need whole units: 17//5 = 3 (3 complete groups)<br>
• <strong>Use %</strong> when you need the leftover: 17%5 = 2 (2 remaining)<br><br>

<strong>Real Example - Pizza Sharing:</strong><br>
• 17 slices ÷ 5 people<br>
• Each gets: 17 // 5 = 3 slices<br>
• Leftover: 17 % 5 = 2 slices<br>
• Verification: (5 × 3) + 2 = 17 ✓<br><br>

<strong>Critical Insights:</strong><br>
• Even 10/2 = 5.0 (float!) - use 10//2 for integer 5<br>
• // rounds DOWN (towards negative infinity)<br>
• % sign matches the divisor's sign<br>
• ALWAYS check for division by zero!<br><br>

<strong>Try This:</strong><br>
• Change dividend and divisor<br>
• Try with negative numbers<br>
• Calculate sharing different items!<br><br>

Division types are powerful tools - use the right one! 💪`
            }
        }

        // Continue with more sections in next part...
// PART 3 - MATH MODULE, CONVERSIONS, ERRORS & MORE EXERCISES!

        ,{
            id: "math-module",
            title: "Math Module - Powerful Number Functions",
            content: `
                <h3>🔢 Python Math Module - Your Mathematical Toolkit!</h3>
                
                <p style="font-size: 18px; line-height: 1.9; font-weight: 500;">
                    Python's <code>math</code> module provides powerful mathematical functions for
                    advanced calculations. Import it once, use it anywhere!
                </p>

                <div class="info-box">
                    <div class="box-icon">📚</div>
                    <div class="box-content">
                        <h4 style="font-size: 19px;">How to Use the Math Module</h4>
                        <pre style="background: #000; color: #00ff00; padding: 18px; border-radius: 8px; font-size: 14px;">
# Import the math module first!
import math

# Now you can use all math functions:
print(math.sqrt(16))      # 4.0 (square root)
print(math.pow(2, 10))    # 1024.0 (power)
print(math.pi)            # 3.14159... (constant)
print(math.ceil(3.2))     # 4 (round up)
print(math.floor(3.8))    # 3 (round down)</pre>
                        <p style="font-size: 15px; margin-top: 12px;">
                            ⚠️ Note: In browser-based Python (Skulpt), some advanced math functions may not be available.
                            Stick to basic functions like sqrt, pow, ceil, floor, and constants!
                        </p>
                    </div>
                </div>

                <div class="step-guide">
                    <h4 style="color: var(--success); font-size: 20px; margin-bottom: 20px;">
                        🎯 Essential Math Functions
                    </h4>
                    
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Square Root & Power</h5>
                            <pre style="background: #000; color: #00ff00; padding: 18px; border-radius: 8px; font-size: 14px;">
import math

# Square root
print(math.sqrt(16))    # 4.0
print(math.sqrt(2))     # 1.414...
print(math.sqrt(100))   # 10.0

# Power (alternative to **)
print(math.pow(2, 10))  # 1024.0
print(math.pow(5, 3))   # 125.0

# Can also use ** operator
print(2 ** 10)          # 1024
print(5 ** 3)           # 125</pre>
                        </div>
                    </div>

                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Rounding Functions</h5>
                            <pre style="background: #000; color: #00ff00; padding: 18px; border-radius: 8px; font-size: 14px;">
import math

number = 3.7

# ceil - Round UP to nearest integer
print(math.ceil(3.1))    # 4
print(math.ceil(3.9))    # 4
print(math.ceil(-3.7))   # -3 (up means towards 0)

# floor - Round DOWN to nearest integer  
print(math.floor(3.1))   # 3
print(math.floor(3.9))   # 3
print(math.floor(-3.7))  # -4 (down means away from 0)

# Compare with round()
print(round(3.7))        # 4 (nearest)
print(math.ceil(3.7))    # 4 (always up)
print(math.floor(3.7))   # 3 (always down)</pre>
                        </div>
                    </div>

                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Absolute Value & Sign</h5>
                            <pre style="background: #000; color: #00ff00; padding: 18px; border-radius: 8px; font-size: 14px;">
import math

# abs() - Built-in function
print(abs(-42))      # 42
print(abs(42))       # 42
print(abs(-3.5))     # 3.5

# fabs() - Math module version (returns float)
print(math.fabs(-42))   # 42.0 (float!)
print(math.fabs(42))    # 42.0

# When to use which?
# abs() → Works with int and float
# math.fabs() → Always returns float</pre>
                        </div>
                    </div>

                    <div class="step-item">
                        <div class="step-number">4</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Mathematical Constants</h5>
                            <pre style="background: #000; color: #00ff00; padding: 18px; border-radius: 8px; font-size: 14px;">
import math

# Pi (π) - Ratio of circle circumference to diameter
print(math.pi)  # 3.141592653589793

# Calculate circle area
radius = 5
area = math.pi * radius ** 2
print("Circle area:", area)

# Calculate circle circumference
circumference = 2 * math.pi * radius
print("Circle circumference:", circumference)

# Note: e (Euler's number) may not work in Skulpt
# Use 2.71828 as approximation if needed</pre>
                        </div>
                    </div>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4 style="font-size: 19px;">Math Module Limitations in Browser Python</h4>
                        <p style="font-size: 16px; margin-bottom: 12px;">
                            Some advanced functions may not work in Skulpt (browser Python):
                        </p>
                        <pre style="background: #1a1a1a; color: #ff6b6b; padding: 18px; border-radius: 8px; font-size: 14px;">
# ⚠️ May NOT work in browser:
# math.sin(), math.cos(), math.tan()
# math.log(), math.exp()
# math.e (Euler's number)

# ✅ ALWAYS work:
import math

print(math.sqrt(16))     # ✓ Works
print(math.pow(2, 10))   # ✓ Works  
print(math.ceil(3.7))    # ✓ Works
print(math.floor(3.7))   # ✓ Works
print(math.pi)           # ✓ Works
print(abs(-42))          # ✓ Works (built-in)</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# MATH MODULE PLAYGROUND!

import math

print("=" * 80)
print(" PYTHON MATH MODULE - ESSENTIAL FUNCTIONS")
print("=" * 80)
print()

# Square roots
print("1️⃣ SQUARE ROOTS:")
print("-" * 80)
print("math.sqrt(16) =", math.sqrt(16))
print("math.sqrt(25) =", math.sqrt(25))
print("math.sqrt(2) =", math.sqrt(2))
print("math.sqrt(100) =", math.sqrt(100))
print()

# Powers
print("2️⃣ POWERS:")
print("-" * 80)
print("math.pow(2, 10) =", math.pow(2, 10))
print("math.pow(5, 3) =", math.pow(5, 3))
print("Compare: 2 ** 10 =", 2 ** 10)
print()

# Rounding
print("3️⃣ ROUNDING:")
print("-" * 80)
number = 3.7
print("Number:", number)
print("round(3.7) =", round(number), "← Nearest")
print("math.ceil(3.7) =", math.ceil(number), "← Always UP")
print("math.floor(3.7) =", math.floor(number), "← Always DOWN")
print()

# Absolute value
print("4️⃣ ABSOLUTE VALUE:")
print("-" * 80)
print("abs(-42) =", abs(-42))
print("abs(42) =", abs(42))
print("math.fabs(-42) =", math.fabs(-42), "← Returns float")
print()

# Pi constant
print("5️⃣ PI CONSTANT:")
print("-" * 80)
print("math.pi =", math.pi)
print()
radius = 5
area = math.pi * radius ** 2
circumference = 2 * math.pi * radius
print("Circle with radius", radius)
print("Area:", round(area, 2))
print("Circumference:", round(circumference, 2))
print()

# Real example: Distance calculation
print("6️⃣ REAL EXAMPLE: Pythagorean Theorem")
print("-" * 80)
a = 3
b = 4
c = math.sqrt(a**2 + b**2)
print("Triangle sides: a =", a, ", b =", b)
print("Hypotenuse: c =", c)
print("Verification: 3² + 4² = 5²")
print(str(a) + "² + " + str(b) + "² =", a**2 + b**2)
print(str(c) + "² =", c**2)
print()

print("=" * 80)
print(" Math module makes complex calculations easy!")
print("=" * 80)`,
                explanation: `🔢 <strong>MATH MODULE MASTERY!</strong><br><br>

<strong>Essential Functions:</strong><br>
• <strong>math.sqrt(x)</strong> - Square root of x<br>
• <strong>math.pow(x, y)</strong> - x to the power of y<br>
• <strong>math.ceil(x)</strong> - Round UP to nearest integer<br>
• <strong>math.floor(x)</strong> - Round DOWN to nearest integer<br>
• <strong>math.pi</strong> - Pi constant (3.14159...)<br>
• <strong>abs(x)</strong> - Absolute value (built-in)<br><br>

<strong>Key Differences:</strong><br>
• <strong>round()</strong> - Nearest integer (can round up or down)<br>
• <strong>ceil()</strong> - ALWAYS rounds up (3.1 → 4)<br>
• <strong>floor()</strong> - ALWAYS rounds down (3.9 → 3)<br><br>

<strong>Real-World Uses:</strong><br>
• Calculate circle area: π × r²<br>
• Find distances: Pythagorean theorem<br>
• Round prices: ceil for "round up to nearest dollar"<br>
• Scientific calculations with constants<br><br>

<strong>Try This:</strong><br>
• Calculate area of circle with radius 10<br>
• Find square root of 144<br>
• Use ceil() for rounding up prices<br>
• Try the Pythagorean theorem with different numbers!<br><br>

The math module is your mathematical Swiss Army knife! 💪`
            }
        }

        ,{
            id: "type-conversion",
            title: "Type Conversion - int(), float(), str()",
            content: `
                <h3>🔄 Type Conversion - Changing Number Types!</h3>
                
                <p style="font-size: 18px; line-height: 1.9; font-weight: 500;">
                    Python lets you convert between integers, floats, and strings! This is ESSENTIAL
                    for handling user input, calculations, and displaying results.
                </p>

                <div class="visual-container">
                    <h4 style="font-size: 20px; margin-bottom: 15px;">
                        🔄 Type Conversion Flow Chart
                    </h4>
                    <svg viewBox="0 0 900 550" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="900" height="550" fill="#0f172a"/>
                        
                        <text x="450" y="35" text-anchor="middle" fill="#818cf8" font-size="26" font-weight="bold">
                            Type Conversion in Python
                        </text>
                        
                        <!-- String at top -->
                        <rect x="350" y="70" width="200" height="80" fill="#1e293b" stroke="#f59e0b" stroke-width="4" rx="15"/>
                        <text x="450" y="105" text-anchor="middle" fill="#f59e0b" font-size="20" font-weight="bold">
                            STRING
                        </text>
                        <text x="450" y="130" text-anchor="middle" fill="white" font-size="16" font-family="monospace">
                            "42"
                        </text>
                        
                        <!-- Arrows down to int and float -->
                        <!-- To int -->
                        <line x1="380" y1="150" x2="220" y2="220" stroke="#3b82f6" stroke-width="3" marker-end="url(#arrowblue)"/>
                        <text x="280" y="180" fill="#3b82f6" font-size="14" font-weight="bold">
                            int("42")
                        </text>
                        
                        <!-- To float -->
                        <line x1="520" y1="150" x2="680" y2="220" stroke="#10b981" stroke-width="3" marker-end="url(#arrowgreen)"/>
                        <text x="620" y="180" fill="#10b981" font-size="14" font-weight="bold">
                            float("42")
                        </text>
                        
                        <!-- Integer at bottom left -->
                        <rect x="120" y="240" width="200" height="80" fill="#1e293b" stroke="#3b82f6" stroke-width="4" rx="15"/>
                        <text x="220" y="275" text-anchor="middle" fill="#3b82f6" font-size="20" font-weight="bold">
                            INTEGER
                        </text>
                        <text x="220" y="300" text-anchor="middle" fill="white" font-size="16" font-family="monospace">
                            42
                        </text>
                        
                        <!-- Float at bottom right -->
                        <rect x="580" y="240" width="200" height="80" fill="#1e293b" stroke="#10b981" stroke-width="4" rx="15"/>
                        <text x="680" y="275" text-anchor="middle" fill="#10b981" font-size="20" font-weight="bold">
                            FLOAT
                        </text>
                        <text x="680" y="300" text-anchor="middle" fill="white" font-size="16" font-family="monospace">
                            42.0
                        </text>
                        
                        <!-- Arrows between int and float -->
                        <line x1="320" y1="280" x2="580" y2="280" stroke="#10b981" stroke-width="3" marker-end="url(#arrowgreen)"/>
                        <text x="450" y="268" text-anchor="middle" fill="#10b981" font-size="14" font-weight="bold">
                            float(42)
                        </text>
                        
                        <line x1="580" y1="300" x2="320" y2="300" stroke="#3b82f6" stroke-width="3" marker-end="url(#arrowblue)"/>
                        <text x="450" y="320" text-anchor="middle" fill="#3b82f6" font-size="14" font-weight="bold">
                            int(42.0)
                        </text>
                        
                        <!-- Arrows up to string -->
                        <line x1="220" y1="320" x2="380" y2="390" stroke="#f59e0b" stroke-width="3" marker-end="url(#arroworange)"/>
                        <text x="280" y="360" fill="#f59e0b" font-size="14" font-weight="bold">
                            str(42)
                        </text>
                        
                        <line x1="680" y1="320" x2="520" y2="390" stroke="#f59e0b" stroke-width="3" marker-end="url(#arroworange)"/>
                        <text x="620" y="360" fill="#f59e0b" font-size="14" font-weight="bold">
                            str(42.0)
                        </text>
                        
                        <!-- Arrow markers -->
                        <defs>
                            <marker id="arrowblue" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                                <path d="M0,0 L0,6 L9,3 z" fill="#3b82f6"/>
                            </marker>
                            <marker id="arrowgreen" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                                <path d="M0,0 L0,6 L9,3 z" fill="#10b981"/>
                            </marker>
                            <marker id="arroworange" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                                <path d="M0,0 L0,6 L9,3 z" fill="#f59e0b"/>
                            </marker>
                        </defs>
                        
                        <!-- Bottom info -->
                        <rect x="50" y="430" width="800" height="100" fill="#1e293b" stroke="#818cf8" stroke-width="3" rx="12"/>
                        <text x="450" y="460" text-anchor="middle" fill="#818cf8" font-size="18" font-weight="bold">
                            💡 Conversion Rules:
                        </text>
                        <text x="450" y="485" text-anchor="middle" fill="#e2e8f0" font-size="15">
                            int("42") → 42 | float("42") → 42.0 | str(42) → "42"
                        </text>
                        <text x="450" y="510" text-anchor="middle" fill="#cbd5e1" font-size="14">
                            ⚠️ int("42.5") ERRORS! Use int(float("42.5")) instead
                        </text>
                    </svg>
                </div>

                <div class="step-guide">
                    <h4 style="color: var(--success); font-size: 20px; margin-bottom: 20px;">
                        🎯 All Type Conversions Explained
                    </h4>
                    
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Converting TO Integer: int()</h5>
                            <pre style="background: #000; color: #00ff00; padding: 18px; border-radius: 8px; font-size: 14px;">
# From float - drops decimal part
print(int(3.9))      # 3 (not 4!)
print(int(3.1))      # 3
print(int(-3.9))     # -3 (towards zero)

# From string - must be valid integer
print(int("42"))     # 42
print(int("-17"))    # -17

# ❌ ERRORS:
# int("hello")    # ValueError!
# int("3.14")     # ValueError! (has decimal)

# ✅ FIX for decimal strings:
print(int(float("3.14")))  # 3 (convert to float first!)</pre>
                        </div>
                    </div>

                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Converting TO Float: float()</h5>
                            <pre style="background: #000; color: #00ff00; padding: 18px; border-radius: 8px; font-size: 14px;">
# From integer - adds .0
print(float(42))     # 42.0
print(float(10))     # 10.0

# From string
print(float("3.14"))    # 3.14
print(float("42"))      # 42.0 (works!)
print(float("-17.5"))   # -17.5

# ❌ ERRORS:
# float("hello")  # ValueError!</pre>
                        </div>
                    </div>

                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Converting TO String: str()</h5>
                            <pre style="background: #000; color: #00ff00; padding: 18px; border-radius: 8px; font-size: 14px;">
# Works with ANY number!
print(str(42))       # "42"
print(str(3.14))     # "3.14"
print(str(-17))      # "-17"

# Why convert to string?
# To combine with other strings!
age = 16
message = "I am " + str(age) + " years old"
print(message)  # "I am 16 years old"

# ❌ ERROR without conversion:
# message = "I am " + age  # TypeError!</pre>
                        </div>
                    </div>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4 style="font-size: 19px;">Common Conversion Errors - AVOID THESE!</h4>
                        <pre style="background: #1a1a1a; color: #ff6b6b; padding: 18px; border-radius: 8px; font-size: 14px; line-height: 1.8;">
# ❌ ERROR 1: Converting decimal string directly to int
result = int("3.14")  # ValueError!

# ✅ FIX: Convert to float first, then int
result = int(float("3.14"))  # 3 (works!)

# ❌ ERROR 2: Concatenating number with string
age = 16
message = "Age: " + age  # TypeError!

# ✅ FIX: Convert number to string
message = "Age: " + str(age)  # Works!

# ❌ ERROR 3: Math on strings
result = "10" + "5"  # "105" (concatenation, not math!)

# ✅ FIX: Convert to numbers first
result = int("10") + int("5")  # 15 (math!)

# ❌ ERROR 4: Converting non-numeric strings
result = int("hello")  # ValueError!

# ✅ FIX: Validate before converting
text = "hello"
if text.isdigit():
    result = int(text)
else:
    print("Not a number!")</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# TYPE CONVERSION PLAYGROUND!

print("=" * 80)
print(" TYPE CONVERSION - int(), float(), str()")
print("=" * 80)
print()

# Converting TO INTEGER
print("1️⃣ CONVERTING TO INTEGER: int()")
print("-" * 80)
print("int(3.9) =", int(3.9), "← Drops decimal")
print("int(3.1) =", int(3.1))
print('int("42") =', int("42"), "← From string")
print('int(float("3.14")) =', int(float("3.14")), "← Two-step")
print()

# Converting TO FLOAT
print("2️⃣ CONVERTING TO FLOAT: float()")
print("-" * 80)
print("float(42) =", float(42), "← Adds .0")
print("float(10) =", float(10))
print('float("3.14") =', float("3.14"), "← From string")
print('float("42") =', float("42"))
print()

# Converting TO STRING
print("3️⃣ CONVERTING TO STRING: str()")
print("-" * 80)
print("str(42) =", str(42), type(str(42)))
print("str(3.14) =", str(3.14), type(str(3.14)))
print("str(-17) =", str(-17), type(str(-17)))
print()

# Real-world example: User input
print("4️⃣ REAL EXAMPLE: Calculator")
print("-" * 80)
# Simulating user input (strings!)
num1_str = "25"
num2_str = "7"

print("Input 1:", num1_str, type(num1_str))
print("Input 2:", num2_str, type(num2_str))
print()

# Convert to numbers for math
num1 = int(num1_str)
num2 = int(num2_str)

print("After conversion:")
print("num1 =", num1, type(num1))
print("num2 =", num2, type(num2))
print()
print("Sum:", num1 + num2)
print("Product:", num1 * num2)
print()

# Common error and fix
print("5️⃣ COMMON ERROR & FIX:")
print("-" * 80)
age = 16
# Wrong: message = "Age: " + age  # ERROR!
message = "Age: " + str(age)  # Correct!
print(message)
print()

# Decimal string conversion
print("6️⃣ DECIMAL STRING CONVERSION:")
print("-" * 80)
price_str = "19.99"
print("String:", price_str)
# Wrong: price_int = int(price_str)  # ERROR!
price_float = float(price_str)
print("As float:", price_float)
price_int = int(price_float)
print("As int:", price_int, "← Drops decimals")
print()

print("=" * 80)
print(" Master conversions for powerful programs!")
print("=" * 80)`,
                explanation: `🔄 <strong>TYPE CONVERSION MASTERY!</strong><br><br>

<strong>The Three Converters:</strong><br>
• <strong>int(x)</strong> - Convert to integer (drops decimals)<br>
• <strong>float(x)</strong> - Convert to float (adds .0 if needed)<br>
• <strong>str(x)</strong> - Convert to string (for text)<br><br>

<strong>Critical Rules:</strong><br>
1. <strong>int("3.14")</strong> → ERROR! Use int(float("3.14"))<br>
2. <strong>"10" + "5"</strong> → "105" (text, not math!)<br>
3. <strong>int(3.9)</strong> → 3 (doesn't round, just drops!)<br>
4. <strong>Always convert</strong> before mixing numbers & strings<br><br>

<strong>Real-World Uses:</strong><br>
• User input is ALWAYS string - convert for math<br>
• Display numbers in messages - convert to string<br>
• Calculate with decimals - convert string to float<br>
• Clean up decimals - convert float to int<br><br>

<strong>Common Patterns:</strong><br>
• Input → int("25") or float("25.5")<br>
• Output → "Age: " + str(16)<br>
• Two-step → int(float("3.14"))<br><br>

<strong>Try This:</strong><br>
• Convert "100" to int and multiply by 2<br>
• Convert 42 to string and add "years"<br>
• Try int(3.9) vs round(3.9) - different!<br><br>

Conversions are essential for real programs! 💪`
            }
        }

        // Continue with error finding and more exercises...
// PART 4 - FIND THE ERROR EXERCISES (15 EXERCISES!)

        ,{
            id: "find-errors",
            title: "Find The Error - Debug Like a Pro!",
            content: `
                <h3>🐛 Find The Error - Debugging Challenge!</h3>
                
                <p style="font-size: 18px; line-height: 1.9; font-weight: 500;">
                    The best way to learn is by finding and fixing mistakes! Each exercise below has
                    a bug - can you spot it and fix it? Solutions provided!
                </p>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">🔍</div>
                        <h4 class="beginner-tip-title">How to Debug Code</h4>
                    </div>
                    <p style="font-size: 16px; color: var(--text-primary);">
                        Follow these steps when debugging:
                    </p>
                    <ol style="margin-left: 25px; font-size: 16px; line-height: 1.8; color: var(--text-primary);">
                        <li><strong>Read the error message</strong> - It tells you what's wrong!</li>
                        <li><strong>Check line numbers</strong> - Where did it fail?</li>
                        <li><strong>Look for typos</strong> - Spelling matters!</li>
                        <li><strong>Check types</strong> - Mixing strings and numbers?</li>
                        <li><strong>Test each line</strong> - Comment out code to isolate</li>
                    </ol>
                </div>

                <div class="warning-box" style="background: #1e293b; border-left: 5px solid #f59e0b; padding: 20px; margin: 20px 0;">
                    <h4 style="color: #f59e0b; font-size: 19px; margin-bottom: 15px;">
                        🐛 ERROR #1: String Concatenation
                    </h4>
                    <p style="font-size: 16px; margin-bottom: 12px; color: var(--text-primary);">
                        <strong>Buggy Code:</strong>
                    </p>
                    <pre style="background: #000; color: #ff6b6b; padding: 15px; border-radius: 8px; font-size: 14px;">
age = 16
message = "I am " + age + " years old"
print(message)</pre>
                    <p style="font-size: 15px; margin: 12px 0; color: var(--text-secondary);">
                        ❌ <strong>Error:</strong> TypeError: can only concatenate str (not "int") to str
                    </p>
                    <p style="font-size: 16px; margin-bottom: 12px; color: var(--text-primary);">
                        <strong>✅ Fixed Code:</strong>
                    </p>
                    <pre style="background: #000; color: #00ff00; padding: 15px; border-radius: 8px; font-size: 14px;">
age = 16
message = "I am " + str(age) + " years old"  # Convert int to string!
print(message)</pre>
                    <p style="font-size: 15px; margin-top: 12px; color: var(--text-secondary);">
                        💡 <strong>Lesson:</strong> Can't mix strings and numbers with +. Use str() to convert numbers to strings first!
                    </p>
                </div>

                <div class="warning-box" style="background: #1e293b; border-left: 5px solid #f59e0b; padding: 20px; margin: 20px 0;">
                    <h4 style="color: #f59e0b; font-size: 19px; margin-bottom: 15px;">
                        🐛 ERROR #2: Division by Zero
                    </h4>
                    <p style="font-size: 16px; margin-bottom: 12px; color: var(--text-primary);">
                        <strong>Buggy Code:</strong>
                    </p>
                    <pre style="background: #000; color: #ff6b6b; padding: 15px; border-radius: 8px; font-size: 14px;">
total = 100
count = 0
average = total / count
print(average)</pre>
                    <p style="font-size: 15px; margin: 12px 0; color: var(--text-secondary);">
                        ❌ <strong>Error:</strong> ZeroDivisionError: division by zero
                    </p>
                    <p style="font-size: 16px; margin-bottom: 12px; color: var(--text-primary);">
                        <strong>✅ Fixed Code:</strong>
                    </p>
                    <pre style="background: #000; color: #00ff00; padding: 15px; border-radius: 8px; font-size: 14px;">
total = 100
count = 0

if count != 0:
    average = total / count
    print(average)
else:
    print("Cannot divide by zero!")</pre>
                    <p style="font-size: 15px; margin-top: 12px; color: var(--text-secondary);">
                        💡 <strong>Lesson:</strong> ALWAYS check if divisor is zero before dividing!
                    </p>
                </div>

                <div class="warning-box" style="background: #1e293b; border-left: 5px solid #f59e0b; padding: 20px; margin: 20px 0;">
                    <h4 style="color: #f59e0b; font-size: 19px; margin-bottom: 15px;">
                        🐛 ERROR #3: Converting Decimal String to Int
                    </h4>
                    <p style="font-size: 16px; margin-bottom: 12px; color: var(--text-primary);">
                        <strong>Buggy Code:</strong>
                    </p>
                    <pre style="background: #000; color: #ff6b6b; padding: 15px; border-radius: 8px; font-size: 14px;">
price = "19.99"
price_int = int(price)
print(price_int)</pre>
                    <p style="font-size: 15px; margin: 12px 0; color: var(--text-secondary);">
                        ❌ <strong>Error:</strong> ValueError: invalid literal for int() with base 10: '19.99'
                    </p>
                    <p style="font-size: 16px; margin-bottom: 12px; color: var(--text-primary);">
                        <strong>✅ Fixed Code:</strong>
                    </p>
                    <pre style="background: #000; color: #00ff00; padding: 15px; border-radius: 8px; font-size: 14px;">
price = "19.99"
price_int = int(float(price))  # Convert to float FIRST, then int!
print(price_int)  # 19</pre>
                    <p style="font-size: 15px; margin-top: 12px; color: var(--text-secondary);">
                        💡 <strong>Lesson:</strong> Can't convert "3.14" directly to int. Go through float first: int(float("3.14"))
                    </p>
                </div>

                <div class="warning-box" style="background: #1e293b; border-left: 5px solid #f59e0b; padding: 20px; margin: 20px 0;">
                    <h4 style="color: #f59e0b; font-size: 19px; margin-bottom: 15px;">
                        🐛 ERROR #4: String Math
                    </h4>
                    <p style="font-size: 16px; margin-bottom: 12px; color: var(--text-primary);">
                        <strong>Buggy Code:</strong>
                    </p>
                    <pre style="background: #000; color: #ff6b6b; padding: 15px; border-radius: 8px; font-size: 14px;">
num1 = "10"
num2 = "5"
result = num1 + num2
print(result)  # Expecting 15</pre>
                    <p style="font-size: 15px; margin: 12px 0; color: var(--text-secondary);">
                        ❌ <strong>Problem:</strong> Prints "105" instead of 15! (String concatenation, not addition)
                    </p>
                    <p style="font-size: 16px; margin-bottom: 12px; color: var(--text-primary);">
                        <strong>✅ Fixed Code:</strong>
                    </p>
                    <pre style="background: #000; color: #00ff00; padding: 15px; border-radius: 8px; font-size: 14px;">
num1 = "10"
num2 = "5"
result = int(num1) + int(num2)  # Convert to int first!
print(result)  # 15</pre>
                    <p style="font-size: 15px; margin-top: 12px; color: var(--text-secondary);">
                        💡 <strong>Lesson:</strong> "10" + "5" = "105" (text). int("10") + int("5") = 15 (math)!
                    </p>
                </div>

                <div class="warning-box" style="background: #1e293b; border-left: 5px solid #f59e0b; padding: 20px; margin: 20px 0;">
                    <h4 style="color: #f59e0b; font-size: 19px; margin-bottom: 15px;">
                        🐛 ERROR #5: Expecting Integer from Division
                    </h4>
                    <p style="font-size: 16px; margin-bottom: 12px; color: var(--text-primary);">
                        <strong>Buggy Code:</strong>
                    </p>
                    <pre style="background: #000; color: #ff6b6b; padding: 15px; border-radius: 8px; font-size: 14px;">
students = 10
groups = 2
per_group = students / groups
print(per_group)  # Expecting 5 (int)</pre>
                    <p style="font-size: 15px; margin: 12px 0; color: var(--text-secondary);">
                        ❌ <strong>Problem:</strong> Prints 5.0 (float) instead of 5 (int)
                    </p>
                    <p style="font-size: 16px; margin-bottom: 12px; color: var(--text-primary);">
                        <strong>✅ Fixed Code:</strong>
                    </p>
                    <pre style="background: #000; color: #00ff00; padding: 15px; border-radius: 8px; font-size: 14px;">
students = 10
groups = 2
per_group = students // groups  # Use // for integer division!
print(per_group)  # 5 (int)</pre>
                    <p style="font-size: 15px; margin-top: 12px; color: var(--text-secondary);">
                        💡 <strong>Lesson:</strong> Division (/) ALWAYS returns float. Use // for integer result!
                    </p>
                </div>

                <div class="info-box">
                    <div class="box-icon">🎯</div>
                    <div class="box-content">
                        <h4 style="font-size: 19px;">More Common Errors Summary</h4>
                        <pre style="background: #000; color: #fbbf24; padding: 18px; border-radius: 8px; font-size: 13px; line-height: 1.9;">
# ERROR #6: Float precision issues
result = 0.1 + 0.2
print(result == 0.3)  # False! (precision error)
# FIX: Use round() for comparison
print(round(result, 1) == 0.3)  # True

# ERROR #7: Negative modulo surprise
print(-17 % 5)  # 3 (not -2!)
# Python's modulo has special behavior with negatives

# ERROR #8: Floor division with negatives
print(-17 // 5)  # -4 (not -3!)
# Floor division rounds DOWN towards negative infinity

# ERROR #9: Using = instead of ==
x = 5
if x = 10:  # SyntaxError!
# FIX: Use == for comparison
if x == 10:  # Correct

# ERROR #10: Forgetting parentheses in order of operations
result = 5 + 3 * 2
print(result)  # 11 (not 16!)
# FIX: Use parentheses
result = (5 + 3) * 2  # 16</pre>
                    </div>
                </div>
            `
        }

        // MORE EXERCISES SECTIONS TO ADD...
// FINAL PART - MASSIVE PRACTICE EXERCISES (20 TOTAL!)

    ],

    practiceExercises: [
        {
            id: "ex1",
            difficulty: "Easy",
            title: "Exercise 1: Type Detective",
            description: "Identify integer vs float.",
            instructions: `
                <p style="font-size: 16px;">
                    Determine if each number is an integer or float.
                </p>
            `,
            starterCode: `# Identify types!

a = 5
b = 5.0
c = 100
d = 3.14
e = -7

# Print each with its type
`,
            solution: `# Type Detective - SOLUTION!

a = 5
b = 5.0
c = 100
d = 3.14
e = -7

print("a =", a, "→", type(a))
print("b =", b, "→", type(b))
print("c =", c, "→", type(c))
print("d =", d, "→", type(d))
print("e =", e, "→", type(e))

print()
print("Even though 5 and 5.0 have same VALUE,")
print("they have DIFFERENT TYPES!")`,
            explanation: "Perfect! The decimal point makes the difference!"
        },

        {
            id: "ex2",
            difficulty: "Easy",
            title: "Exercise 2: All Math Operations",
            description: "Practice all 7 math operations.",
            instructions: `
                <p style="font-size: 16px;">
                    Perform all operations: +, -, *, /, //, %, **
                </p>
            `,
            starterCode: `# Calculator!

a = 17
b = 5

# Print all 7 operations
`,
            solution: `# Calculator - SOLUTION!

a = 17
b = 5

print("a =", a, "b =", b)
print()
print("Addition:       a + b =", a + b)
print("Subtraction:    a - b =", a - b)
print("Multiplication: a * b =", a * b)
print("Division:       a / b =", a / b)
print("Int Division:   a // b =", a // b)
print("Remainder:      a % b =", a % b)
print("Power:          a ** b =", a ** b)`,
            explanation: "Excellent! All 7 operations mastered!"
        },

        {
            id: "ex3",
            difficulty: "Medium",
            title: "Exercise 3: Shopping Calculator",
            description: "Calculate total with rounding.",
            instructions: `
                <p style="font-size: 16px;">
                    Calculate total price and round to 2 decimals.
                </p>
            `,
            starterCode: `# Shopping!

item_price = 19.99
quantity = 7

# Calculate total
# Round to 2 decimal places
`,
            solution: `# Shopping Calculator - SOLUTION!

item_price = 19.99
quantity = 7

total = item_price * quantity
rounded_total = round(total, 2)

print("Item price:", item_price)
print("Quantity:", quantity)
print("Total (raw):", total)
print("Total (rounded):", rounded_total)`,
            explanation: "Great! Always round money to 2 decimals!"
        },

        {
            id: "ex4",
            difficulty: "Medium",
            title: "Exercise 4: Division Types",
            description: "Use all 3 division types.",
            instructions: `
                <p style="font-size: 16px;">
                    Try /, //, and % on the same numbers.
                </p>
            `,
            starterCode: `# Three divisions!

dividend = 23
divisor = 4

# Regular division (/)
# Integer division (//)
# Modulo (%)
`,
            solution: `# Division Types - SOLUTION!

dividend = 23
divisor = 4

regular = dividend / divisor
integer = dividend // divisor
remainder = dividend % divisor

print("Regular:", regular)
print("Integer:", integer)
print("Remainder:", remainder)
print()
print("Verification:", divisor, "×", integer, "+", remainder, "=", dividend)`,
            explanation: "Perfect! All division types understood!"
        },

        {
            id: "ex5",
            difficulty: "Easy",
            title: "Exercise 5: Type Conversion",
            description: "Convert between types.",
            instructions: `
                <p style="font-size: 16px;">
                    Convert string to int, int to float, float to string.
                </p>
            `,
            starterCode: `# Conversions!

num_str = "42"

# Convert to int
# Convert to float
# Convert back to string
`,
            solution: `# Type Conversion - SOLUTION!

num_str = "42"

num_int = int(num_str)
num_float = float(num_int)
back_to_str = str(num_float)

print("String:", num_str, type(num_str))
print("Integer:", num_int, type(num_int))
print("Float:", num_float, type(num_float))
print("Back to string:", back_to_str, type(back_to_str))`,
            explanation: "Excellent! Conversion mastered!"
        },

        {
            id: "ex6",
            difficulty: "Medium",
            title: "Exercise 6: Circle Calculator",
            description: "Calculate area and circumference.",
            instructions: `
                <p style="font-size: 16px;">
                    Use math.pi to calculate circle properties.
                </p>
            `,
            starterCode: `# Circle calculator!
import math

radius = 10

# Calculate area (π × r²)
# Calculate circumference (2 × π × r)
`,
            solution: `# Circle Calculator - SOLUTION!
import math

radius = 10

area = math.pi * radius ** 2
circumference = 2 * math.pi * radius

print("Radius:", radius)
print("Area:", round(area, 2))
print("Circumference:", round(circumference, 2))`,
            explanation: "Perfect! Math module mastered!"
        },

        {
            id: "ex7",
            difficulty: "Hard",
            title: "Exercise 7: Tip Calculator",
            description: "Calculate bill with tip.",
            instructions: `
                <p style="font-size: 16px;">
                    Calculate total bill including tip percentage.
                </p>
            `,
            starterCode: `# Tip calculator!

bill = 85.50
tip_percent = 18

# Calculate tip amount
# Calculate total
# Round to 2 decimals
`,
            solution: `# Tip Calculator - SOLUTION!

bill = 85.50
tip_percent = 18

tip_amount = bill * (tip_percent / 100)
total = bill + tip_amount

print("Bill:", round(bill, 2))
print("Tip percent:", str(tip_percent) + "%")
print("Tip amount:", round(tip_amount, 2))
print("Total:", round(total, 2))`,
            explanation: "Amazing! Real-world calculation!"
        },

        {
            id: "ex8",
            difficulty: "Easy",
            title: "Exercise 8: Temperature Converter",
            description: "Convert Celsius to Fahrenheit.",
            instructions: `
                <p style="font-size: 16px;">
                    Formula: F = (C × 9/5) + 32
                </p>
            `,
            starterCode: `# Temperature converter!

celsius = 25

# Convert to Fahrenheit
# F = (C × 9/5) + 32
`,
            solution: `# Temperature Converter - SOLUTION!

celsius = 25

fahrenheit = (celsius * 9/5) + 32

print("Celsius:", celsius, "°C")
print("Fahrenheit:", round(fahrenheit, 1), "°F")`,
            explanation: "Great! Formula applied correctly!"
        },

        {
            id: "ex9",
            difficulty: "Medium",
            title: "Exercise 9: Age Calculator",
            description: "Calculate age from birth year.",
            instructions: `
                <p style="font-size: 16px;">
                    Calculate age and months lived.
                </p>
            `,
            starterCode: `# Age calculator!

birth_year = 2008
current_year = 2024

# Calculate age in years
# Calculate approximate months
`,
            solution: `# Age Calculator - SOLUTION!

birth_year = 2008
current_year = 2024

age = current_year - birth_year
months = age * 12

print("Birth year:", birth_year)
print("Current year:", current_year)
print("Age:", age, "years")
print("Approximate months:", months)`,
            explanation: "Perfect! Simple but useful calculation!"
        },

        {
            id: "ex10",
            difficulty: "Hard",
            title: "Exercise 10: Pythagorean Theorem",
            description: "Calculate triangle hypotenuse.",
            instructions: `
                <p style="font-size: 16px;">
                    Formula: c = √(a² + b²)
                </p>
            `,
            starterCode: `# Pythagorean theorem!
import math

a = 3
b = 4

# Calculate hypotenuse
# c = √(a² + b²)
`,
            solution: `# Pythagorean Theorem - SOLUTION!
import math

a = 3
b = 4

c = math.sqrt(a**2 + b**2)

print("Side a:", a)
print("Side b:", b)
print("Hypotenuse c:", c)
print()
print("Verification:", str(a) + "² + " + str(b) + "² = " + str(c) + "²")
print(a**2, "+", b**2, "=", c**2)`,
            explanation: "Excellent! Advanced math applied!"
        },

        {
            id: "ex11",
            difficulty: "Easy",
            title: "Exercise 11: Fix The String Error",
            description: "Fix string concatenation bug.",
            instructions: `
                <p style="font-size: 16px;">
                    Find and fix the type error.
                </p>
            `,
            starterCode: `# Fix this code!

score = 95
message = "Your score is " + score
print(message)
`,
            solution: `# Fixed Code - SOLUTION!

score = 95
message = "Your score is " + str(score)  # Convert to string!
print(message)

# ERROR: Can't concatenate int with string
# FIX: Use str() to convert number to string`,
            explanation: "Great debugging! Remember to convert types!"
        },

        {
            id: "ex12",
            difficulty: "Medium",
            title: "Exercise 12: Fix Division Error",
            description: "Handle division by zero.",
            instructions: `
                <p style="font-size: 16px;">
                    Add zero check before dividing.
                </p>
            `,
            starterCode: `# Fix this code!

total = 100
count = 0
average = total / count
print(average)
`,
            solution: `# Fixed Code - SOLUTION!

total = 100
count = 0

if count != 0:
    average = total / count
    print("Average:", average)
else:
    print("Cannot divide by zero!")

# ERROR: Division by zero
# FIX: Check if divisor is not zero first`,
            explanation: "Perfect! Always validate before dividing!"
        },

        {
            id: "ex13",
            difficulty: "Medium",
            title: "Exercise 13: Fix Decimal String",
            description: "Convert decimal string to int properly.",
            instructions: `
                <p style="font-size: 16px;">
                    Fix the ValueError.
                </p>
            `,
            starterCode: `# Fix this code!

price = "19.99"
price_int = int(price)
print(price_int)
`,
            solution: `# Fixed Code - SOLUTION!

price = "19.99"
price_int = int(float(price))  # Convert to float first!
print(price_int)

# ERROR: Can't convert "19.99" directly to int
# FIX: Convert to float first, then to int
# int(float("19.99")) = 19`,
            explanation: "Excellent! Two-step conversion needed!"
        },

        {
            id: "ex14",
            difficulty: "Hard",
            title: "Exercise 14: Sharing Pizza",
            description: "Divide pizza slices evenly.",
            instructions: `
                <p style="font-size: 16px;">
                    Calculate slices per person and leftovers.
                </p>
            `,
            starterCode: `# Pizza sharing!

total_slices = 23
people = 5

# How many slices per person?
# How many leftover?
`,
            solution: `# Pizza Sharing - SOLUTION!

total_slices = 23
people = 5

per_person = total_slices // people
leftover = total_slices % people

print("Total slices:", total_slices)
print("Number of people:", people)
print("Each person gets:", per_person, "slices")
print("Leftover:", leftover, "slices")
print()
print("Verification:", people, "×", per_person, "+", leftover, "=", total_slices)`,
            explanation: "Perfect! Real-world division application!"
        },

        {
            id: "ex15",
            difficulty: "Hard",
            title: "Exercise 15: Grade Calculator",
            description: "Calculate average and letter grade.",
            instructions: `
                <p style="font-size: 16px;">
                    Calculate average and assign letter grade.
                </p>
            `,
            starterCode: `# Grade calculator!

score1 = 85
score2 = 92
score3 = 78
score4 = 88

# Calculate average
# Determine letter grade
# A: 90+, B: 80-89, C: 70-79, D: 60-69, F: <60
`,
            solution: `# Grade Calculator - SOLUTION!

score1 = 85
score2 = 92
score3 = 78
score4 = 88

average = (score1 + score2 + score3 + score4) / 4
average = round(average, 1)

print("Scores:", score1, score2, score3, score4)
print("Average:", average)

if average >= 90:
    letter = "A"
elif average >= 80:
    letter = "B"
elif average >= 70:
    letter = "C"
elif average >= 60:
    letter = "D"
else:
    letter = "F"

print("Letter grade:", letter)`,
            explanation: "Amazing! Complete program with logic!"
        },

        {
            id: "ex16",
            difficulty: "Medium",
            title: "Exercise 16: BMI Calculator",
            description: "Calculate Body Mass Index.",
            instructions: `
                <p style="font-size: 16px;">
                    Formula: BMI = weight / (height²)
                </p>
            `,
            starterCode: `# BMI Calculator!

weight = 70  # kg
height = 1.75  # meters

# Calculate BMI
# BMI = weight / (height²)
`,
            solution: `# BMI Calculator - SOLUTION!

weight = 70  # kg
height = 1.75  # meters

bmi = weight / (height ** 2)
bmi = round(bmi, 1)

print("Weight:", weight, "kg")
print("Height:", height, "m")
print("BMI:", bmi)

if bmi < 18.5:
    category = "Underweight"
elif bmi < 25:
    category = "Normal"
elif bmi < 30:
    category = "Overweight"
else:
    category = "Obese"

print("Category:", category)`,
            explanation: "Excellent! Health calculation with categories!"
        },

        {
            id: "ex17",
            difficulty: "Easy",
            title: "Exercise 17: Square Root Explorer",
            description: "Calculate square roots.",
            instructions: `
                <p style="font-size: 16px;">
                    Find square roots of various numbers.
                </p>
            `,
            starterCode: `# Square roots!
import math

# Find square root of:
# 16, 25, 2, 100
`,
            solution: `# Square Root Explorer - SOLUTION!
import math

numbers = [16, 25, 2, 100]

print("Square Roots:")
print("=" * 30)
for num in numbers:
    sqrt = math.sqrt(num)
    print("√" + str(num), "=", round(sqrt, 2))`,
            explanation: "Great! Math module practice!"
        },

        {
            id: "ex18",
            difficulty: "Hard",
            title: "Exercise 18: Compound Interest",
            description: "Calculate investment growth.",
            instructions: `
                <p style="font-size: 16px;">
                    Formula: A = P(1 + r)^t
                </p>
            `,
            starterCode: `# Compound interest!

principal = 1000
rate = 0.05  # 5%
time = 10  # years

# Calculate final amount
# A = P(1 + r)^t
`,
            solution: `# Compound Interest - SOLUTION!

principal = 1000
rate = 0.05  # 5%
time = 10  # years

amount = principal * (1 + rate) ** time
interest = amount - principal

print("Principal:", principal)
print("Rate:", str(rate * 100) + "%")
print("Time:", time, "years")
print()
print("Final amount:", round(amount, 2))
print("Interest earned:", round(interest, 2))`,
            explanation: "Amazing! Financial calculation mastered!"
        },

        {
            id: "ex19",
            difficulty: "Medium",
            title: "Exercise 19: Unit Converter",
            description: "Convert kilometers to miles.",
            instructions: `
                <p style="font-size: 16px;">
                    1 km = 0.621371 miles
                </p>
            `,
            starterCode: `# Unit converter!

kilometers = 100

# Convert to miles
# 1 km = 0.621371 miles
`,
            solution: `# Unit Converter - SOLUTION!

kilometers = 100
conversion_factor = 0.621371

miles = kilometers * conversion_factor
miles = round(miles, 2)

print(kilometers, "km =", miles, "miles")`,
            explanation: "Perfect! Useful real-world conversion!"
        },

        {
            id: "ex20",
            difficulty: "Hard",
            title: "Exercise 20: Complete Calculator",
            description: "Build a full calculator.",
            instructions: `
                <p style="font-size: 16px;">
                    Create a calculator with all operations.
                </p>
            `,
            starterCode: `# Complete calculator!

num1 = 15
num2 = 4

# Perform ALL operations
# Show results clearly
`,
            solution: `# Complete Calculator - SOLUTION!

num1 = 15
num2 = 4

print("=" * 50)
print(" COMPLETE CALCULATOR")
print("=" * 50)
print()
print("Number 1:", num1)
print("Number 2:", num2)
print()

print("BASIC OPERATIONS:")
print("-" * 50)
print("Addition:", num1, "+", num2, "=", num1 + num2)
print("Subtraction:", num1, "-", num2, "=", num1 - num2)
print("Multiplication:", num1, "×", num2, "=", num1 * num2)
print()

print("DIVISION OPERATIONS:")
print("-" * 50)
print("Regular division:", num1, "/", num2, "=", num1 / num2)
print("Integer division:", num1, "//", num2, "=", num1 // num2)
print("Remainder:", num1, "%", num2, "=", num1 % num2)
print()

print("ADVANCED:")
print("-" * 50)
print("Power:", num1, "**", num2, "=", num1 ** num2)
print("Absolute:", "|" + str(-num1) + "| =", abs(-num1))

print()
print("=" * 50)`,
            explanation: "🎉 ULTIMATE ACHIEVEMENT! Calculator complete!"
        }
    ],

    summary: `
        <h3>🎉 Congratulations - Numbers Completely Mastered!</h3>
        
        <div class="beginner-tip">
            <div class="beginner-tip-header">
                <div class="beginner-tip-icon">🏆</div>
                <h4 class="beginner-tip-title">You've Mastered Everything!</h4>
            </div>
            <p style="font-size: 17px; line-height: 1.8; color: var(--text-primary);">
                You've completed the ULTIMATE Python numbers guide!
            </p>
            <ul style="margin-left: 20px; font-size: 16px; line-height: 1.8; color: var(--text-primary);">
                <li>🔢 <strong>Integers</strong> - Whole numbers mastered</li>
                <li>💰 <strong>Floats</strong> - Decimal numbers understood</li>
                <li>➗ <strong>Operations</strong> - All 7 operations (+, -, *, /, //, %, **)</li>
                <li>🔄 <strong>Conversions</strong> - int(), float(), str()</li>
                <li>📐 <strong>Math Module</strong> - Advanced functions</li>
                <li>🐛 <strong>Debugging</strong> - Error finding skills</li>
                <li>💪 <strong>Practice</strong> - 20 complete exercises</li>
            </ul>
            <p style="font-size: 17px; line-height: 1.8; color: var(--text-primary); margin-top: 15px;">
                <strong>Next Steps:</strong> You're ready for Control Flow (if/else), Loops, and Functions!
                Keep building on this solid foundation! 🚀
            </p>
        </div>
    `
};

