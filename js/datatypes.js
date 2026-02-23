// 🌟🌟🌟 PYTHON DATA TYPES - ULTIMATE MEGA GUIDE 🌟🌟🌟
// The most comprehensive beginner's guide to Python data types!

var datatypes = {
    title: "Python Data Types",
    description: "The Ultimate Complete Guide to Python Data Types",
    breadcrumb: ["Fundamentals", "Data Types"],
    
    sections: [
        {
            id: "intro-datatypes",
            title: "Introduction to Data Types",
            content: `
                <h3>🎨 What Are Data Types? (The Foundation of Programming!)</h3>
                
                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">🧰</div>
                        <h4 class="beginner-tip-title">Real-World Analogy: Your Room's Organization System!</h4>
                    </div>
                    <p style="font-size: 17px; line-height: 1.9; color: var(--text-primary);">
                        Imagine organizing your room. Would you:
                    </p>
                    <ul style="margin-left: 20px; font-size: 16px; line-height: 1.8; color: var(--text-primary);">
                        <li>📚 Store <strong>books</strong> in a laundry basket? NO!</li>
                        <li>👕 Store <strong>clothes</strong> in a bookshelf? NO!</li>
                        <li>🎮 Store <strong>video games</strong> in your sock drawer? NO!</li>
                    </ul>
                    <p style="font-size: 17px; line-height: 1.9; color: var(--text-primary); margin-top: 15px;">
                        <strong>Each item needs the RIGHT container!</strong> Same in Python:
                    </p>
                    <ul style="margin-left: 20px; font-size: 16px; line-height: 1.8; color: var(--text-primary);">
                        <li>📝 <strong>Text</strong> → Strings ("Hello")</li>
                        <li>🔢 <strong>Whole numbers</strong> → Integers (42)</li>
                        <li>💰 <strong>Decimals</strong> → Floats (3.14)</li>
                        <li>✓ <strong>True/False</strong> → Booleans (True)</li>
                        <li>📋 <strong>Collections</strong> → Lists ([1,2,3])</li>
                        <li>📖 <strong>Key-Value</strong> → Dictionaries ({"name": "Alice"})</li>
                    </ul>
                </div>

                <div class="visual-container">
                    <h4>🤔 Why Data Types Matter: The "+" Mystery!</h4>
                    <svg viewBox="0 0 900 450" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="900" height="450" fill="#0f172a"/>
                        
                        <text x="450" y="35" text-anchor="middle" fill="#818cf8" font-size="24" font-weight="bold">
                            Same Symbol (+), Different Meanings - Data Types Solve This!
                        </text>
                        
                        <!-- Scenario 1: Numbers -->
                        <rect x="50" y="70" width="380" height="320" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="15"/>
                        <text x="240" y="105" text-anchor="middle" fill="#3b82f6" font-size="20" font-weight="bold">
                            SCENARIO 1: Numbers
                        </text>
                        
                        <text x="240" y="135" text-anchor="middle" fill="#e2e8f0" font-size="16">
                            Code: 5 + 3
                        </text>
                        
                        <rect x="140" y="160" width="80" height="50" fill="#3b82f6" rx="8"/>
                        <text x="180" y="192" text-anchor="middle" fill="white" font-size="28" font-weight="bold">5</text>
                        <text x="180" y="225" text-anchor="middle" fill="#cbd5e1" font-size="12">Integer</text>
                        
                        <text x="240" y="192" text-anchor="middle" fill="#f59e0b" font-size="36" font-weight="bold">+</text>
                        
                        <rect x="280" y="160" width="80" height="50" fill="#3b82f6" rx="8"/>
                        <text x="320" y="192" text-anchor="middle" fill="white" font-size="28" font-weight="bold">3</text>
                        <text x="320" y="225" text-anchor="middle" fill="#cbd5e1" font-size="12">Integer</text>
                        
                        <path d="M 240 245 L 240 285" stroke="#10b981" stroke-width="4" marker-end="url(#arrow1)"/>
                        
                        <rect x="140" y="295" width="200" height="70" fill="#10b981" stroke="#059669" stroke-width="3" rx="10"/>
                        <text x="240" y="320" text-anchor="middle" fill="white" font-size="16">Python thinks:</text>
                        <text x="240" y="345" text-anchor="middle" fill="white" font-size="24" font-weight="bold">"ADD them!"</text>
                        <text x="240" y="365" text-anchor="middle" fill="white" font-size="18">Result: 8</text>
                        
                        <!-- Scenario 2: Strings -->
                        <rect x="470" y="70" width="380" height="320" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="15"/>
                        <text x="660" y="105" text-anchor="middle" fill="#10b981" font-size="20" font-weight="bold">
                            SCENARIO 2: Strings
                        </text>
                        
                        <text x="660" y="135" text-anchor="middle" fill="#e2e8f0" font-size="16">
                            Code: "5" + "3"
                        </text>
                        
                        <rect x="560" y="160" width="80" height="50" fill="#10b981" rx="8"/>
                        <text x="600" y="192" text-anchor="middle" fill="white" font-size="28" font-weight="bold">"5"</text>
                        <text x="600" y="225" text-anchor="middle" fill="#cbd5e1" font-size="12">String</text>
                        
                        <text x="660" y="192" text-anchor="middle" fill="#f59e0b" font-size="36" font-weight="bold">+</text>
                        
                        <rect x="700" y="160" width="80" height="50" fill="#10b981" rx="8"/>
                        <text x="740" y="192" text-anchor="middle" fill="white" font-size="28" font-weight="bold">"3"</text>
                        <text x="740" y="225" text-anchor="middle" fill="#cbd5e1" font-size="12">String</text>
                        
                        <path d="M 660 245 L 660 285" stroke="#3b82f6" stroke-width="4" marker-end="url(#arrow2)"/>
                        
                        <rect x="560" y="295" width="200" height="70" fill="#3b82f6" stroke="#2563eb" stroke-width="3" rx="10"/>
                        <text x="660" y="320" text-anchor="middle" fill="white" font-size="16">Python thinks:</text>
                        <text x="660" y="345" text-anchor="middle" fill="white" font-size="24" font-weight="bold">"JOIN them!"</text>
                        <text x="660" y="365" text-anchor="middle" fill="white" font-size="18">Result: "53"</text>
                        
                        <text x="450" y="425" text-anchor="middle" fill="#f59e0b" font-size="18" font-weight="bold">
                            Data types tell Python what action to perform! 🧠
                        </text>
                        
                        <defs>
                            <marker id="arrow1" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto">
                                <polygon points="0 0, 10 5, 0 10" fill="#10b981"/>
                            </marker>
                            <marker id="arrow2" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto">
                                <polygon points="0 0, 10 5, 0 10" fill="#3b82f6"/>
                            </marker>
                        </defs>
                    </svg>
                </div>

                <div class="visual-container">
                    <h4>📊 Python's 8 Main Data Types</h4>
                    <svg viewBox="0 0 900 700" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="900" height="700" fill="#0f172a"/>
                        
                        <text x="450" y="35" text-anchor="middle" fill="#818cf8" font-size="26" font-weight="bold">
                            The 8 Core Python Data Types
                        </text>
                        
                        <!-- Row 1 -->
                        <rect x="30" y="70" width="200" height="130" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="130" y="95" text-anchor="middle" fill="#10b981" font-size="18" font-weight="bold">📝 String</text>
                        <text x="130" y="120" text-anchor="middle" fill="#e2e8f0" font-size="15">"Hello"</text>
                        <text x="130" y="145" text-anchor="middle" fill="#cbd5e1" font-size="12">Text in quotes</text>
                        <text x="130" y="165" text-anchor="middle" fill="#cbd5e1" font-size="11">names, messages</text>
                        <text x="130" y="185" text-anchor="middle" fill="#10b981" font-size="10">type: str</text>
                        
                        <rect x="250" y="70" width="200" height="130" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="10"/>
                        <text x="350" y="95" text-anchor="middle" fill="#3b82f6" font-size="18" font-weight="bold">🔢 Integer</text>
                        <text x="350" y="120" text-anchor="middle" fill="#e2e8f0" font-size="15">42</text>
                        <text x="350" y="145" text-anchor="middle" fill="#cbd5e1" font-size="12">Whole numbers</text>
                        <text x="350" y="165" text-anchor="middle" fill="#cbd5e1" font-size="11">age, count</text>
                        <text x="350" y="185" text-anchor="middle" fill="#3b82f6" font-size="10">type: int</text>
                        
                        <rect x="470" y="70" width="200" height="130" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="10"/>
                        <text x="570" y="95" text-anchor="middle" fill="#f59e0b" font-size="18" font-weight="bold">💰 Float</text>
                        <text x="570" y="120" text-anchor="middle" fill="#e2e8f0" font-size="15">3.14</text>
                        <text x="570" y="145" text-anchor="middle" fill="#cbd5e1" font-size="12">Decimals</text>
                        <text x="570" y="165" text-anchor="middle" fill="#cbd5e1" font-size="11">price, height</text>
                        <text x="570" y="185" text-anchor="middle" fill="#f59e0b" font-size="10">type: float</text>
                        
                        <rect x="690" y="70" width="180" height="130" fill="#1e293b" stroke="#ec4899" stroke-width="3" rx="10"/>
                        <text x="780" y="95" text-anchor="middle" fill="#ec4899" font-size="18" font-weight="bold">✓ Boolean</text>
                        <text x="780" y="120" text-anchor="middle" fill="#e2e8f0" font-size="15">True/False</text>
                        <text x="780" y="145" text-anchor="middle" fill="#cbd5e1" font-size="12">Yes or No</text>
                        <text x="780" y="165" text-anchor="middle" fill="#cbd5e1" font-size="11">decisions</text>
                        <text x="780" y="185" text-anchor="middle" fill="#ec4899" font-size="10">type: bool</text>
                        
                        <!-- Row 2 -->
                        <rect x="30" y="220" width="260" height="130" fill="#1e293b" stroke="#8b5cf6" stroke-width="3" rx="10"/>
                        <text x="160" y="245" text-anchor="middle" fill="#8b5cf6" font-size="18" font-weight="bold">📋 List</text>
                        <text x="160" y="270" text-anchor="middle" fill="#e2e8f0" font-size="15">[1, 2, 3]</text>
                        <text x="160" y="295" text-anchor="middle" fill="#cbd5e1" font-size="12">Ordered, changeable</text>
                        <text x="160" y="315" text-anchor="middle" fill="#cbd5e1" font-size="11">collections</text>
                        <text x="160" y="335" text-anchor="middle" fill="#8b5cf6" font-size="10">type: list</text>
                        
                        <rect x="310" y="220" width="260" height="130" fill="#1e293b" stroke="#06b6d4" stroke-width="3" rx="10"/>
                        <text x="440" y="245" text-anchor="middle" fill="#06b6d4" font-size="18" font-weight="bold">📌 Tuple</text>
                        <text x="440" y="270" text-anchor="middle" fill="#e2e8f0" font-size="15">(1, 2, 3)</text>
                        <text x="440" y="295" text-anchor="middle" fill="#cbd5e1" font-size="12">Ordered, fixed</text>
                        <text x="440" y="315" text-anchor="middle" fill="#cbd5e1" font-size="11">unchangeable</text>
                        <text x="440" y="335" text-anchor="middle" fill="#06b6d4" font-size="10">type: tuple</text>
                        
                        <rect x="590" y="220" width="280" height="130" fill="#1e293b" stroke="#f43f5e" stroke-width="3" rx="10"/>
                        <text x="730" y="245" text-anchor="middle" fill="#f43f5e" font-size="18" font-weight="bold">📖 Dictionary</text>
                        <text x="730" y="270" text-anchor="middle" fill="#e2e8f0" font-size="14">{"key": "value"}</text>
                        <text x="730" y="295" text-anchor="middle" fill="#cbd5e1" font-size="12">Key-value pairs</text>
                        <text x="730" y="315" text-anchor="middle" fill="#cbd5e1" font-size="11">lookups</text>
                        <text x="730" y="335" text-anchor="middle" fill="#f43f5e" font-size="10">type: dict</text>
                        
                        <!-- Row 3 -->
                        <rect x="30" y="370" width="260" height="130" fill="#1e293b" stroke="#14b8a6" stroke-width="3" rx="10"/>
                        <text x="160" y="395" text-anchor="middle" fill="#14b8a6" font-size="18" font-weight="bold">🎯 Set</text>
                        <text x="160" y="420" text-anchor="middle" fill="#e2e8f0" font-size="15">{1, 2, 3}</text>
                        <text x="160" y="445" text-anchor="middle" fill="#cbd5e1" font-size="12">Unique items</text>
                        <text x="160" y="465" text-anchor="middle" fill="#cbd5e1" font-size="11">no duplicates</text>
                        <text x="160" y="485" text-anchor="middle" fill="#14b8a6" font-size="10">type: set</text>
                        
                        <rect x="310" y="370" width="560" height="130" fill="#1e293b" stroke="#94a3b8" stroke-width="3" rx="10"/>
                        <text x="590" y="395" text-anchor="middle" fill="#94a3b8" font-size="18" font-weight="bold">⭕ None</text>
                        <text x="590" y="420" text-anchor="middle" fill="#e2e8f0" font-size="15">None</text>
                        <text x="590" y="445" text-anchor="middle" fill="#cbd5e1" font-size="12">Represents "nothing"</text>
                        <text x="590" y="465" text-anchor="middle" fill="#cbd5e1" font-size="11">empty value</text>
                        <text x="590" y="485" text-anchor="middle" fill="#94a3b8" font-size="10">type: NoneType</text>
                        
                        <!-- Bottom box -->
                        <rect x="30" y="520" width="840" height="160" fill="#1e293b" stroke="#818cf8" stroke-width="3" rx="12"/>
                        <text x="450" y="555" text-anchor="middle" fill="#10b981" font-size="20" font-weight="bold">
                            🎓 Dynamic Typing - Python's Magic!
                        </text>
                        <text x="450" y="585" text-anchor="middle" fill="#e2e8f0" font-size="15">
                            Python AUTOMATICALLY figures out types!
                        </text>
                        <text x="450" y="610" text-anchor="middle" fill="#e2e8f0" font-size="14">
                            x = 5 → "Whole number! Type: int"
                        </text>
                        <text x="450" y="635" text-anchor="middle" fill="#e2e8f0" font-size="14">
                            name = "Alice" → "In quotes! Type: str"
                        </text>
                        <text x="450" y="660" text-anchor="middle" fill="#cbd5e1" font-size="13" style="font-style: italic;">
                            You never declare types - Python is SMART! 🧠✨
                        </text>
                    </svg>
                </div>

                <div class="info-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4>The type() Function - Your Type Detective!</h4>
                        <p>Want to know what type something is? Use <code>type()</code>!</p>
                        <pre style="background: #000; color: #00ff00; padding: 15px; border-radius: 8px; margin: 10px 0; font-size: 14px;">
print(type(5))          # &lt;class 'int'&gt;
print(type("Hello"))    # &lt;class 'str'&gt;
print(type(3.14))       # &lt;class 'float'&gt;
print(type(True))       # &lt;class 'bool'&gt;
print(type([1,2,3]))    # &lt;class 'list'&gt;</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# EXPLORING PYTHON DATA TYPES!

print("=" * 70)
print("PYTHON DATA TYPES - AUTOMATIC DETECTION")
print("=" * 70)
print()

# Create different types
my_name = "Sarah"
my_age = 16
my_height = 5.6
is_student = True
my_grades = [95, 87, 92, 88]
my_info = {"name": "Sarah", "age": 16}

# Check types
print("CHECKING EACH VARIABLE:")
print("-" * 70)
print()

print("my_name =", my_name)
print("  Type:", type(my_name), "← STRING")
print()

print("my_age =", my_age)
print("  Type:", type(my_age), "← INTEGER")
print()

print("my_height =", my_height)
print("  Type:", type(my_height), "← FLOAT")
print()

print("is_student =", is_student)
print("  Type:", type(is_student), "← BOOLEAN")
print()

print("my_grades =", my_grades)
print("  Type:", type(my_grades), "← LIST")
print()

print("my_info =", my_info)
print("  Type:", type(my_info), "← DICTIONARY")
print()

print("=" * 70)
print("Python figured out ALL types automatically!")
print("=" * 70)`,
                explanation: "🎯 <strong>Try It!</strong> Python automatically detects types!<br><br><strong>Experiments:</strong><br>• Change my_age to 16.5 - what type now?<br>• Change my_name to 123 - still string? No!<br>• Add items to my_grades<br><br>This is <strong>Dynamic Typing</strong>!"
            }
        },

        {
            id: "strings-complete",
            title: "Strings - Text Data",
            content: `
                <h3>📝 Strings - Complete Guide to Text in Python!</h3>
                
                <p style="font-size: 17px; line-height: 1.9;">
                    A <strong>String</strong> is Python's way of storing <strong>text</strong>. Think of it as 
                    a necklace where each character is a bead!
                </p>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">📖</div>
                        <h4 class="beginner-tip-title">Golden Rule: Strings Are ALWAYS in Quotes!</h4>
                    </div>
                    <ul style="margin-left: 20px; font-size: 16px; line-height: 1.8; color: var(--text-primary);">
                        <li>✅ <code>"Hello"</code> - String (double quotes)</li>
                        <li>✅ <code>'Python'</code> - String (single quotes)</li>
                        <li>✅ <code>"123"</code> - String (numbers in quotes = text!)</li>
                        <li>❌ <code>Hello</code> - NOT a string (no quotes!)</li>
                        <li>❌ <code>123</code> - NOT a string (it's a number!)</li>
                    </ul>
                </div>

                <div class="visual-container">
                    <h4>🔤 String Anatomy - Every Character Has a Position!</h4>
                    <svg viewBox="0 0 900 480" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="900" height="480" fill="#0f172a"/>
                        
                        <text x="450" y="35" text-anchor="middle" fill="#10b981" font-size="24" font-weight="bold">
                            String Structure: "Python" (6 characters)
                        </text>
                        
                        <!-- Quote -->
                        <text x="100" y="115" fill="#f59e0b" font-size="48" font-weight="bold">"</text>
                        
                        <!-- Characters -->
                        <rect x="150" y="75" width="80" height="70" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="8"/>
                        <text x="190" y="118" text-anchor="middle" fill="#e2e8f0" font-size="34" font-weight="bold">P</text>
                        <text x="190" y="165" text-anchor="middle" fill="#3b82f6" font-size="14" font-weight="bold">[0]</text>
                        <text x="190" y="185" text-anchor="middle" fill="#ec4899" font-size="13">[-6]</text>
                        
                        <rect x="245" y="75" width="80" height="70" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="8"/>
                        <text x="285" y="118" text-anchor="middle" fill="#e2e8f0" font-size="34" font-weight="bold">y</text>
                        <text x="285" y="165" text-anchor="middle" fill="#3b82f6" font-size="14" font-weight="bold">[1]</text>
                        <text x="285" y="185" text-anchor="middle" fill="#ec4899" font-size="13">[-5]</text>
                        
                        <rect x="340" y="75" width="80" height="70" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="8"/>
                        <text x="380" y="118" text-anchor="middle" fill="#e2e8f0" font-size="34" font-weight="bold">t</text>
                        <text x="380" y="165" text-anchor="middle" fill="#3b82f6" font-size="14" font-weight="bold">[2]</text>
                        <text x="380" y="185" text-anchor="middle" fill="#ec4899" font-size="13">[-4]</text>
                        
                        <rect x="435" y="75" width="80" height="70" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="8"/>
                        <text x="475" y="118" text-anchor="middle" fill="#e2e8f0" font-size="34" font-weight="bold">h</text>
                        <text x="475" y="165" text-anchor="middle" fill="#3b82f6" font-size="14" font-weight="bold">[3]</text>
                        <text x="475" y="185" text-anchor="middle" fill="#ec4899" font-size="13">[-3]</text>
                        
                        <rect x="530" y="75" width="80" height="70" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="8"/>
                        <text x="570" y="118" text-anchor="middle" fill="#e2e8f0" font-size="34" font-weight="bold">o</text>
                        <text x="570" y="165" text-anchor="middle" fill="#3b82f6" font-size="14" font-weight="bold">[4]</text>
                        <text x="570" y="185" text-anchor="middle" fill="#ec4899" font-size="13">[-2]</text>
                        
                        <rect x="625" y="75" width="80" height="70" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="8"/>
                        <text x="665" y="118" text-anchor="middle" fill="#e2e8f0" font-size="34" font-weight="bold">n</text>
                        <text x="665" y="165" text-anchor="middle" fill="#3b82f6" font-size="14" font-weight="bold">[5]</text>
                        <text x="665" y="185" text-anchor="middle" fill="#ec4899" font-size="13">[-1]</text>
                        
                        <!-- Quote -->
                        <text x="720" y="115" fill="#f59e0b" font-size="48" font-weight="bold">"</text>
                        
                        <!-- Rules box -->
                        <rect x="50" y="220" width="800" height="240" fill="#1e293b" stroke="#818cf8" stroke-width="3" rx="12"/>
                        <text x="450" y="255" text-anchor="middle" fill="#10b981" font-size="20" font-weight="bold">
                            📌 String Indexing Rules
                        </text>
                        
                        <text x="70" y="290" fill="#e2e8f0" font-size="16">
                            1️⃣ Indexing starts at 0 (first = [0])
                        </text>
                        <text x="70" y="320" fill="#e2e8f0" font-size="16">
                            2️⃣ Use brackets: word[0] gets first character
                        </text>
                        <text x="70" y="350" fill="#e2e8f0" font-size="16">
                            3️⃣ Negative indexes count from end: [-1] = last
                        </text>
                        <text x="70" y="380" fill="#e2e8f0" font-size="16">
                            4️⃣ Strings are IMMUTABLE (can't change!)
                        </text>
                        <text x="70" y="415" fill="#cbd5e1" font-size="14">
                            ✅ word = "Python", word[0] → "P", word[-1] → "n"
                        </text>
                        <text x="70" y="440" fill="#ef4444" font-size="14">
                            ❌ word[0] = "C" → ERROR! Can't change strings!
                        </text>
                    </svg>
                </div>

                <div class="step-guide">
                    <h4 style="color: var(--success); margin-bottom: 20px;">🎨 Three Ways to Create Strings</h4>
                    
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5>Single Quotes ' '</h5>
                            <pre style="background: #000; color: #00ff00; padding: 15px; border-radius: 8px; font-size: 14px;">
message = 'Hello World'
name = 'Python'</pre>
                            <p>Use when no apostrophes inside</p>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5>Double Quotes " " (Best!)</h5>
                            <pre style="background: #000; color: #00ff00; padding: 15px; border-radius: 8px; font-size: 14px;">
message = "It's great!"
quote = "She said 'Hello!'"</pre>
                            <p>✅ Recommended! Can include apostrophes</p>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5>Triple Quotes """ """</h5>
                            <pre style="background: #000; color: #00ff00; padding: 15px; border-radius: 8px; font-size: 14px;">
story = """Once upon a time,
there was a programmer
who loved Python!"""</pre>
                            <p>For multiple lines</p>
                        </div>
                    </div>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>Common String Mistakes!</h4>
                        <pre style="background: #000; color: #ff4444; padding: 15px; border-radius: 8px; font-size: 14px;">
# ❌ Mixing quotes
msg = "Hello'  # Error!

# ❌ No quotes
name = Hello  # Error!

# ❌ Changing string
word = "Python"
word[0] = "C"  # Error!

# ✅ CORRECT
msg = "Hello"
name = "Python"
word = "Cython"  # New string</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# STRING PLAYGROUND!

print("=" * 70)
print("STRING OPERATIONS")
print("=" * 70)
print()

# Creating strings
first = "Alice"
last = "Johnson"

print("STRINGS:")
print("First:", first)
print("Last:", last)
print()

# Combining
full = first + " " + last
greeting = "Hello, " + full + "!"
print("Full name:", full)
print("Greeting:", greeting)
print()

# Length
print("LENGTH:")
print("Full name has", len(full), "characters")
print()

# Methods
print("METHODS:")
print("Uppercase:", full.upper())
print("Lowercase:", full.lower())
print("Title:", full.title())
print()

# Accessing characters
word = "Python"
print("ACCESSING:")
print("Word:", word)
print("First [0]:", word[0])
print("Last [-1]:", word[-1])
print()

# Slicing
print("SLICING:")
print("First 3 [0:3]:", word[0:3])
print("Last 3 [-3:]:", word[-3:])
print("Middle [1:5]:", word[1:5])
print()

print("=" * 70)`,
                explanation: "🚀 <strong>Try It!</strong> All string operations!<br><br><strong>Learn:</strong><br>• Combining strings<br>• String length<br>• Case changes<br>• Character access<br>• Slicing<br><br><strong>Experiment:</strong> Add your name, try slicing!"
            }
        },

        {
            id: "numbers-complete",
            title: "Numbers - Integers & Floats",
            content: `
                <h3>🔢 Numbers in Python - Complete Guide!</h3>
                
                <p style="font-size: 17px; line-height: 1.9;">
                    Python has <strong>two number types</strong>, each for different jobs!
                </p>

                <div class="visual-container">
                    <h4>📊 Integer vs Float - Complete Comparison</h4>
                    <svg viewBox="0 0 900 650" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="900" height="650" fill="#0f172a"/>
                        
                        <text x="450" y="35" text-anchor="middle" fill="#818cf8" font-size="26" font-weight="bold">
                            Integer vs Float - Know the Difference!
                        </text>
                        
                        <!-- Integer -->
                        <rect x="30" y="70" width="410" height="540" fill="#1e293b" stroke="#3b82f6" stroke-width="4" rx="15"/>
                        <text x="235" y="110" text-anchor="middle" fill="#3b82f6" font-size="24" font-weight="bold">
                            📊 INTEGER (int)
                        </text>
                        <text x="235" y="140" text-anchor="middle" fill="#e2e8f0" font-size="17">
                            Whole Numbers Only!
                        </text>
                        
                        <!-- Number line -->
                        <line x1="80" y1="200" x2="390" y2="200" stroke="#3b82f6" stroke-width="3"/>
                        <circle cx="80" cy="200" r="9" fill="#3b82f6"/>
                        <text x="80" y="225" text-anchor="middle" fill="#e2e8f0" font-size="15">-5</text>
                        
                        <circle cx="158" cy="200" r="9" fill="#3b82f6"/>
                        <text x="158" y="225" text-anchor="middle" fill="#e2e8f0" font-size="15">-2</text>
                        
                        <circle cx="235" cy="200" r="9" fill="#3b82f6"/>
                        <text x="235" y="225" text-anchor="middle" fill="#e2e8f0" font-size="15">0</text>
                        
                        <circle cx="312" cy="200" r="9" fill="#3b82f6"/>
                        <text x="312" y="225" text-anchor="middle" fill="#e2e8f0" font-size="15">3</text>
                        
                        <circle cx="390" cy="200" r="9" fill="#3b82f6"/>
                        <text x="390" y="225" text-anchor="middle" fill="#e2e8f0" font-size="15">7</text>
                        
                        <text x="235" y="265" text-anchor="middle" fill="#10b981" font-size="18" font-weight="bold">
                            Examples:
                        </text>
                        <text x="80" y="295" fill="#e2e8f0" font-size="15">• 42</text>
                        <text x="80" y="320" fill="#e2e8f0" font-size="15">• -17</text>
                        <text x="80" y="345" fill="#e2e8f0" font-size="15">• 0</text>
                        <text x="80" y="370" fill="#e2e8f0" font-size="15">• 1000000</text>
                        
                        <text x="260" y="295" fill="#e2e8f0" font-size="15">Use for:</text>
                        <text x="260" y="320" fill="#cbd5e1" font-size="14">✓ Counting</text>
                        <text x="260" y="345" fill="#cbd5e1" font-size="14">✓ Ages</text>
                        <text x="260" y="370" fill="#cbd5e1" font-size="14">✓ Scores</text>
                        
                        <rect x="60" y="395" width="350" height="190" fill="#0f172a" stroke="#3b82f6" stroke-width="2" rx="10"/>
                        <text x="235" y="425" text-anchor="middle" fill="#3b82f6" font-size="17" font-weight="bold">
                            When to Use
                        </text>
                        <text x="235" y="455" text-anchor="middle" fill="#e2e8f0" font-size="14">
                            Counting things that
                        </text>
                        <text x="235" y="478" text-anchor="middle" fill="#e2e8f0" font-size="14">
                            CAN'T be divided!
                        </text>
                        <text x="235" y="508" text-anchor="middle" fill="#cbd5e1" font-size="13">
                            Examples:
                        </text>
                        <text x="235" y="530" text-anchor="middle" fill="#cbd5e1" font-size="13">
                            • Can't have 2.5 students
                        </text>
                        <text x="235" y="550" text-anchor="middle" fill="#cbd5e1" font-size="13">
                            • Can't buy 3.7 pizzas
                        </text>
                        <text x="235" y="570" text-anchor="middle" fill="#10b981" font-size="14" font-weight="bold">
                            → WHOLE numbers only!
                        </text>
                        
                        <!-- Float -->
                        <rect x="460" y="70" width="410" height="540" fill="#1e293b" stroke="#f59e0b" stroke-width="4" rx="15"/>
                        <text x="665" y="110" text-anchor="middle" fill="#f59e0b" font-size="24" font-weight="bold">
                            💰 FLOAT (float)
                        </text>
                        <text x="665" y="140" text-anchor="middle" fill="#e2e8f0" font-size="17">
                            Decimal Numbers!
                        </text>
                        
                        <!-- Number line -->
                        <line x1="510" y1="200" x2="820" y2="200" stroke="#f59e0b" stroke-width="3"/>
                        <circle cx="510" cy="200" r="9" fill="#f59e0b"/>
                        <text x="510" y="225" text-anchor="middle" fill="#e2e8f0" font-size="15">-3.5</text>
                        
                        <circle cx="588" cy="200" r="9" fill="#f59e0b"/>
                        <text x="588" y="225" text-anchor="middle" fill="#e2e8f0" font-size="15">-1.2</text>
                        
                        <circle cx="665" cy="200" r="9" fill="#f59e0b"/>
                        <text x="665" y="225" text-anchor="middle" fill="#e2e8f0" font-size="15">0.0</text>
                        
                        <circle cx="742" cy="200" r="9" fill="#f59e0b"/>
                        <text x="742" y="225" text-anchor="middle" fill="#e2e8f0" font-size="15">2.7</text>
                        
                        <circle cx="820" cy="200" r="9" fill="#f59e0b"/>
                        <text x="820" y="225" text-anchor="middle" fill="#e2e8f0" font-size="15">5.9</text>
                        
                        <text x="665" y="265" text-anchor="middle" fill="#10b981" font-size="18" font-weight="bold">
                            Examples:
                        </text>
                        <text x="510" y="295" fill="#e2e8f0" font-size="15">• 3.14</text>
                        <text x="510" y="320" fill="#e2e8f0" font-size="15">• -0.5</text>
                        <text x="510" y="345" fill="#e2e8f0" font-size="15">• 2.71828</text>
                        <text x="510" y="370" fill="#e2e8f0" font-size="15">• 99.99</text>
                        
                        <text x="690" y="295" fill="#e2e8f0" font-size="15">Use for:</text>
                        <text x="690" y="320" fill="#cbd5e1" font-size="14">✓ Money</text>
                        <text x="690" y="345" fill="#cbd5e1" font-size="14">✓ Heights</text>
                        <text x="690" y="370" fill="#cbd5e1" font-size="14">✓ Weights</text>
                        
                        <rect x="490" y="395" width="350" height="190" fill="#0f172a" stroke="#f59e0b" stroke-width="2" rx="10"/>
                        <text x="665" y="425" text-anchor="middle" fill="#f59e0b" font-size="17" font-weight="bold">
                            When to Use
                        </text>
                        <text x="665" y="455" text-anchor="middle" fill="#e2e8f0" font-size="14">
                            When precision
                        </text>
                        <text x="665" y="478" text-anchor="middle" fill="#e2e8f0" font-size="14">
                            and decimals matter!
                        </text>
                        <text x="665" y="508" text-anchor="middle" fill="#cbd5e1" font-size="13">
                            Examples:
                        </text>
                        <text x="665" y="530" text-anchor="middle" fill="#cbd5e1" font-size="13">
                            • Height: 5.6 feet
                        </text>
                        <text x="665" y="550" text-anchor="middle" fill="#cbd5e1" font-size="13">
                            • Price: 12.99
                        </text>
                        <text x="665" y="570" text-anchor="middle" fill="#10b981" font-size="14" font-weight="bold">
                            → Has decimal point!
                        </text>
                    </svg>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>Division ALWAYS Returns Float!</h4>
                        <pre style="background: #000; color: #00ff00; padding: 15px; border-radius: 8px; font-size: 14px;">
# Division - ALWAYS float!
result = 10 / 2
print(result)  # 5.0 (not 5!)

# Integer division - use //
result = 10 // 3
print(result)  # 3

# Remainder - use %
result = 10 % 3
print(result)  # 1</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# NUMBER PLAYGROUND!

print("=" * 70)
print("NUMBERS IN PYTHON")
print("=" * 70)
print()

# Creating numbers
students = 30
price = 19.99

print("TYPES:")
print("students:", students, type(students))
print("price:", price, type(price))
print()

# All operations
a = 15
b = 4
print("OPERATIONS: a=" + str(a) + ", b=" + str(b))
print("Addition:", a + b)
print("Subtraction:", a - b)
print("Multiplication:", a * b)
print("Division:", a / b, "← float!")
print("Int Division:", a // b)
print("Remainder:", a % b)
print("Power:", a ** b)
print()

# Division surprise
print("DIVISION SURPRISE:")
print("10 / 2 =", 10 / 2, type(10 / 2))
print("10 // 2 =", 10 // 2, type(10 // 2))
print()

# Real example
pizza_price = 12.99
num_pizzas = 5
tax = 0.08

subtotal = pizza_price * num_pizzas
tax_amount = subtotal * tax
total = subtotal + tax_amount

print("PIZZA PARTY:")
print("Price:", pizza_price)
print("Pizzas:", num_pizzas)
print("Subtotal:", round(subtotal, 2))
print("Tax:", round(tax_amount, 2))
print("TOTAL:", round(total, 2))
print()

print("=" * 70)`,
                explanation: "💻 <strong>Try It!</strong> All number operations!<br><br><strong>Learn:</strong><br>• All math operators<br>• Division always gives float<br>• Type conversions<br>• Real calculations<br><br><strong>Experiment:</strong> Change the numbers!"
            }
        },

        {
            id: "booleans-complete",
            title: "Booleans - True/False Logic",
            content: `
                <h3>✓ Booleans - The Power of True and False!</h3>
                
                <p style="font-size: 17px; line-height: 1.9;">
                    A <strong>Boolean</strong> is the simplest data type - it can only be <code>True</code> or <code>False</code>!
                </p>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">💡</div>
                        <h4 class="beginner-tip-title">Think of Booleans Like Light Switches!</h4>
                    </div>
                    <p style="font-size: 16px; line-height: 1.8; color: var(--text-primary);">
                        A light switch has only TWO states:
                    </p>
                    <ul style="margin-left: 20px; font-size: 16px; line-height: 1.8; color: var(--text-primary);">
                        <li>💡 <strong>ON</strong> = True</li>
                        <li>⚫ <strong>OFF</strong> = False</li>
                    </ul>
                    <p style="font-size: 16px; line-height: 1.8; color: var(--text-primary); margin-top: 10px;">
                        Booleans work the same way - only TWO possible values!
                    </p>
                </div>

                <div class="visual-container">
                    <h4>🔘 Boolean Values - Only Two Choices!</h4>
                    <svg viewBox="0 0 900 350" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="900" height="350" fill="#0f172a"/>
                        
                        <text x="450" y="35" text-anchor="middle" fill="#818cf8" font-size="24" font-weight="bold">
                            Boolean - The Simplest Data Type
                        </text>
                        
                        <!-- True -->
                        <rect x="80" y="70" width="350" height="240" fill="#1e293b" stroke="#10b981" stroke-width="4" rx="15"/>
                        <text x="255" y="115" text-anchor="middle" fill="#10b981" font-size="28" font-weight="bold">
                            True
                        </text>
                        <text x="255" y="150" text-anchor="middle" fill="#e2e8f0" font-size="16">
                            Represents:
                        </text>
                        <text x="120" y="185" fill="#e2e8f0" font-size="15">• Yes</text>
                        <text x="120" y="210" fill="#e2e8f0" font-size="15">• On</text>
                        <text x="120" y="235" fill="#e2e8f0" font-size="15">• Correct</text>
                        <text x="120" y="260" fill="#e2e8f0" font-size="15">• Success</text>
                        
                        <text x="310" y="185" fill="#cbd5e1" font-size="14">Examples:</text>
                        <text x="310" y="210" fill="#cbd5e1" font-size="13">5 > 3 → True</text>
                        <text x="310" y="235" fill="#cbd5e1" font-size="13">10 == 10 → True</text>
                        <text x="310" y="260" fill="#cbd5e1" font-size="13">is_logged_in = True</text>
                        
                        <!-- False -->
                        <rect x="470" y="70" width="350" height="240" fill="#1e293b" stroke="#ef4444" stroke-width="4" rx="15"/>
                        <text x="645" y="115" text-anchor="middle" fill="#ef4444" font-size="28" font-weight="bold">
                            False
                        </text>
                        <text x="645" y="150" text-anchor="middle" fill="#e2e8f0" font-size="16">
                            Represents:
                        </text>
                        <text x="510" y="185" fill="#e2e8f0" font-size="15">• No</text>
                        <text x="510" y="210" fill="#e2e8f0" font-size="15">• Off</text>
                        <text x="510" y="235" fill="#e2e8f0" font-size="15">• Incorrect</text>
                        <text x="510" y="260" fill="#e2e8f0" font-size="15">• Failure</text>
                        
                        <text x="700" y="185" fill="#cbd5e1" font-size="14">Examples:</text>
                        <text x="700" y="210" fill="#cbd5e1" font-size="13">3 > 5 → False</text>
                        <text x="700" y="235" fill="#cbd5e1" font-size="13">10 == 20 → False</text>
                        <text x="700" y="260" fill="#cbd5e1" font-size="13">is_admin = False</text>
                    </svg>
                </div>

                <div class="visual-container">
                    <h4>🔍 Comparison Operators - Creating Booleans!</h4>
                    <svg viewBox="0 0 900 500" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="900" height="500" fill="#0f172a"/>
                        
                        <text x="450" y="35" text-anchor="middle" fill="#10b981" font-size="24" font-weight="bold">
                            Comparison Operators - Ask Questions!
                        </text>
                        
                        <!-- Operators -->
                        <rect x="50" y="70" width="800" height="400" fill="#1e293b" stroke="#818cf8" stroke-width="3" rx="12"/>
                        
                        <text x="450" y="110" text-anchor="middle" fill="#818cf8" font-size="20" font-weight="bold">
                            All Comparison Operators
                        </text>
                        
                        <!-- Table header -->
                        <text x="150" y="150" text-anchor="middle" fill="#10b981" font-size="16" font-weight="bold">Operator</text>
                        <text x="350" y="150" text-anchor="middle" fill="#10b981" font-size="16" font-weight="bold">Meaning</text>
                        <text x="620" y="150" text-anchor="middle" fill="#10b981" font-size="16" font-weight="bold">Example</text>
                        
                        <!-- Rows -->
                        <text x="150" y="190" text-anchor="middle" fill="#3b82f6" font-size="18" font-weight="bold">==</text>
                        <text x="350" y="190" text-anchor="middle" fill="#e2e8f0" font-size="15">Equal to</text>
                        <text x="620" y="190" text-anchor="middle" fill="#cbd5e1" font-size="14">5 == 5 → True</text>
                        
                        <text x="150" y="230" text-anchor="middle" fill="#3b82f6" font-size="18" font-weight="bold">!=</text>
                        <text x="350" y="230" text-anchor="middle" fill="#e2e8f0" font-size="15">Not equal to</text>
                        <text x="620" y="230" text-anchor="middle" fill="#cbd5e1" font-size="14">5 != 3 → True</text>
                        
                        <text x="150" y="270" text-anchor="middle" fill="#3b82f6" font-size="18" font-weight="bold">&gt;</text>
                        <text x="350" y="270" text-anchor="middle" fill="#e2e8f0" font-size="15">Greater than</text>
                        <text x="620" y="270" text-anchor="middle" fill="#cbd5e1" font-size="14">5 &gt; 3 → True</text>
                        
                        <text x="150" y="310" text-anchor="middle" fill="#3b82f6" font-size="18" font-weight="bold">&lt;</text>
                        <text x="350" y="310" text-anchor="middle" fill="#e2e8f0" font-size="15">Less than</text>
                        <text x="620" y="310" text-anchor="middle" fill="#cbd5e1" font-size="14">3 &lt; 5 → True</text>
                        
                        <text x="150" y="350" text-anchor="middle" fill="#3b82f6" font-size="18" font-weight="bold">&gt;=</text>
                        <text x="350" y="350" text-anchor="middle" fill="#e2e8f0" font-size="15">Greater or equal</text>
                        <text x="620" y="350" text-anchor="middle" fill="#cbd5e1" font-size="14">5 &gt;= 5 → True</text>
                        
                        <text x="150" y="390" text-anchor="middle" fill="#3b82f6" font-size="18" font-weight="bold">&lt;=</text>
                        <text x="350" y="390" text-anchor="middle" fill="#e2e8f0" font-size="15">Less or equal</text>
                        <text x="620" y="390" text-anchor="middle" fill="#cbd5e1" font-size="14">3 &lt;= 5 → True</text>
                        
                        <text x="450" y="440" text-anchor="middle" fill="#f59e0b" font-size="15" style="font-style: italic;">
                            All comparisons return either True or False!
                        </text>
                    </svg>
                </div>

                <div class="step-guide">
                    <h4 style="color: var(--success); margin-bottom: 20px;">🎯 Three Ways to Get Booleans</h4>
                    
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5>Direct Assignment</h5>
                            <pre style="background: #000; color: #00ff00; padding: 15px; border-radius: 8px; font-size: 14px;">
is_logged_in = True
is_admin = False
game_over = False</pre>
                            <p>Just set it directly!</p>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5>From Comparisons</h5>
                            <pre style="background: #000; color: #00ff00; padding: 15px; border-radius: 8px; font-size="14px;">
age = 16
is_teen = age >= 13 and age <= 19
print(is_teen)  # True</pre>
                            <p>Comparisons return booleans!</p>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5>From Functions</h5>
                            <pre style="background: #000; color: #00ff00; padding: 15px; border-radius: 8px; font-size: 14px;">
text = "Python"
result = text.startswith("Py")
print(result)  # True</pre>
                            <p>Many functions return True/False!</p>
                        </div>
                    </div>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>Common Boolean Mistakes!</h4>
                        <pre style="background: #000; color: #ff4444; padding: 15px; border-radius: 8px; font-size: 14px;">
# ❌ WRONG - lowercase
result = true  # Error! Must be True

# ❌ WRONG - using = instead of ==
if age = 18:  # Error! Use ==

# ❌ WRONG - quotes
is_active = "True"  # This is a STRING!

# ✅ CORRECT
result = True
if age == 18:
is_active = True</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# BOOLEAN PLAYGROUND!

print("=" * 70)
print("BOOLEANS - TRUE AND FALSE")
print("=" * 70)
print()

# Direct booleans
is_student = True
is_adult = False

print("DIRECT VALUES:")
print("is_student:", is_student, type(is_student))
print("is_adult:", is_adult, type(is_adult))
print()

# Comparisons
age = 16
print("COMPARISONS: age =", age)
print("age == 16:", age == 16)
print("age != 18:", age != 18)
print("age > 13:", age > 13)
print("age < 20:", age < 20)
print("age >= 16:", age >= 16)
print("age <= 15:", age <= 15)
print()

# Logical operators
print("LOGICAL OPERATORS:")
is_teen = age >= 13 and age <= 19
can_drive = age >= 16
has_license = True

print("is_teen:", is_teen)
print("can_drive:", can_drive)
print("can_drive AND has_license:", can_drive and has_license)
print("is_teen OR is_adult:", is_teen or is_adult)
print("NOT is_adult:", not is_adult)
print()

# Real example
username = "alice"
password = "secret123"
correct_user = "alice"
correct_pass = "secret123"

user_ok = username == correct_user
pass_ok = password == correct_pass
login_success = user_ok and pass_ok

print("LOGIN SYSTEM:")
print("Username correct:", user_ok)
print("Password correct:", pass_ok)
print("LOGIN SUCCESS:", login_success)
print()

print("=" * 70)`,
                explanation: "🎯 <strong>Try It!</strong> Boolean operations!<br><br><strong>Learn:</strong><br>• True and False values<br>• All comparison operators<br>• Logical AND, OR, NOT<br>• Real login system<br><br><strong>Experiment:</strong> Change age, try different comparisons!"
            }
        
        },

        ,{
            id: "lists-ultimate",
            title: "Lists - Complete Mastery",
            content: `
                <h3>📋 Lists - Your Ultimate Collection Tool!</h3>
                
                <p style="font-size: 18px; line-height: 1.9; font-weight: 500;">
                    Lists are <strong>ordered collections</strong> that can hold multiple items. 
                    Think of them as your digital shopping cart - you can add, remove, and change items!
                </p>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">🛒</div>
                        <h4 class="beginner-tip-title">Think: Shopping Cart Analogy!</h4>
                    </div>
                    <p style="font-size: 17px; line-height: 1.9; color: var(--text-primary);">
                        A list is like a shopping cart where you can:
                    </p>
                    <ul style="margin-left: 20px; font-size: 16px; line-height: 1.8; color: var(--text-primary);">
                        <li>➕ <strong>Add</strong> items → <code>cart.append("milk")</code></li>
                        <li>❌ <strong>Remove</strong> items → <code>cart.remove("bread")</code></li>
                        <li>🔄 <strong>Change</strong> items → <code>cart[0] = "eggs"</code></li>
                        <li>👀 <strong>Check</strong> items → <code>cart[0]</code></li>
                        <li>📊 <strong>Count</strong> items → <code>len(cart)</code></li>
                    </ul>
                </div>

                <div class="step-guide">
                    <h4 style="color: var(--success); margin-bottom: 25px; font-size: 20px;">
                        🎯 Complete List Methods Reference
                    </h4>
                    
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Adding Items</h5>
                            <pre style="background: #000; color: #00ff00; padding: 18px; border-radius: 8px; font-size: 14px;">
# append() - Add to end
fruits = ["apple", "banana"]
fruits.append("cherry")
print(fruits)  # ["apple", "banana", "cherry"]

# insert() - Add at specific position
fruits.insert(0, "mango")  # Add at beginning
print(fruits)  # ["mango", "apple", "banana", "cherry"]

fruits.insert(2, "grape")  # Add at index 2
print(fruits)  # ["mango", "apple", "grape", "banana", "cherry"]

# extend() - Add multiple items
more_fruits = ["orange", "kiwi"]
fruits.extend(more_fruits)
print(fruits)  # All fruits combined!</pre>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Removing Items</h5>
                            <pre style="background: #000; color: #00ff00; padding: 18px; border-radius: 8px; font-size: 14px;">
# remove() - Remove by value
fruits = ["apple", "banana", "cherry"]
fruits.remove("banana")
print(fruits)  # ["apple", "cherry"]

# pop() - Remove last item (returns it!)
last = fruits.pop()
print(last)     # "cherry"
print(fruits)   # ["apple"]

# pop(index) - Remove at specific position
fruits = ["apple", "banana", "cherry"]
first = fruits.pop(0)
print(first)    # "apple"
print(fruits)   # ["banana", "cherry"]

# clear() - Remove ALL items
fruits.clear()
print(fruits)   # []</pre>
                        </div>
                    </div>

                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Sorting & Organizing</h5>
                            <pre style="background: #000; color: #00ff00; padding: 18px; border-radius: 8px; font-size: 14px;">
# sort() - Sort in place (changes original)
numbers = [3, 1, 4, 1, 5, 9, 2]
numbers.sort()
print(numbers)  # [1, 1, 2, 3, 4, 5, 9]

# sort(reverse=True) - Sort descending
numbers.sort(reverse=True)
print(numbers)  # [9, 5, 4, 3, 2, 1, 1]

# reverse() - Reverse order
numbers.reverse()
print(numbers)  # [1, 1, 2, 3, 4, 5, 9]

# sorted() - Sort without changing original
original = [3, 1, 4]
sorted_list = sorted(original)
print(original)      # [3, 1, 4] - unchanged!
print(sorted_list)   # [1, 3, 4] - new sorted list</pre>
                        </div>
                    </div>

                    <div class="step-item">
                        <div class="step-number">4</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Finding & Checking</h5>
                            <pre style="background: #000; color: #00ff00; padding: 18px; border-radius: 8px; font-size: 14px;">
# index() - Find position of item
fruits = ["apple", "banana", "cherry"]
position = fruits.index("banana")
print(position)  # 1

# count() - Count occurrences
numbers = [1, 2, 3, 2, 4, 2, 5]
count = numbers.count(2)
print(count)  # 3 (appears 3 times)

# in - Check if item exists
if "apple" in fruits:
    print("We have apples!")

# len() - Get list length
print(len(fruits))  # 3</pre>
                        </div>
                    </div>
                </div>

                <div class="info-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4 style="font-size: 19px;">List Slicing - Getting Parts of Lists!</h4>
                        <pre style="background: #000; color: #00ff00; padding: 18px; border-radius: 8px; font-size: 14px;">
numbers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

# Basic slicing [start:end]
print(numbers[0:5])    # [0, 1, 2, 3, 4] - First 5
print(numbers[5:])     # [5, 6, 7, 8, 9] - From 5 to end
print(numbers[:5])     # [0, 1, 2, 3, 4] - Start to 5
print(numbers[-3:])    # [7, 8, 9] - Last 3

# Step slicing [start:end:step]
print(numbers[::2])    # [0, 2, 4, 6, 8] - Every 2nd
print(numbers[1::2])   # [1, 3, 5, 7, 9] - Every 2nd starting from 1
print(numbers[::-1])   # [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] - Reversed!</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# COMPLETE LIST OPERATIONS PLAYGROUND!

print("=" * 80)
print(" LISTS - YOUR ULTIMATE COLLECTION TOOL!")
print("=" * 80)
print()

# Creating a shopping cart
print("1. CREATING A SHOPPING CART:")
print("-" * 80)
cart = []
print("Empty cart:", cart)
print()

# Adding items
print("2. ADDING ITEMS (append, insert, extend):")
print("-" * 80)
cart.append("Milk")
cart.append("Bread")
cart.append("Eggs")
print("After adding 3 items:", cart)

cart.insert(0, "Butter")  # Add at beginning
print("After inserting Butter at start:", cart)

more_items = ["Cheese", "Yogurt"]
cart.extend(more_items)
print("After extending with more items:", cart)
print()

# Accessing items
print("3. ACCESSING ITEMS (indexing):")
print("-" * 80)
print("First item [0]:", cart[0])
print("Third item [2]:", cart[2])
print("Last item [-1]:", cart[-1])
print("Second to last [-2]:", cart[-2])
print()

# Modifying items
print("4. MODIFYING ITEMS:")
print("-" * 80)
print("Original:", cart)
cart[1] = "Almond Milk"  # Change second item
print("After changing [1]:", cart)
print()

# Removing items
print("5. REMOVING ITEMS (remove, pop):")
print("-" * 80)
print("Before removal:", cart)
cart.remove("Eggs")
print("After removing Eggs:", cart)

last_item = cart.pop()
print("Popped last item:", last_item)
print("Cart now:", cart)
print()

# List information
print("6. LIST INFORMATION:")
print("-" * 80)
print("Total items:", len(cart))
print("Contains 'Milk'?", "Milk" in cart)
print("Contains 'Pizza'?", "Pizza" in cart)
print()

# Sorting
print("7. SORTING:")
print("-" * 80)
numbers = [5, 2, 8, 1, 9, 3]
print("Original numbers:", numbers)
numbers.sort()
print("Sorted ascending:", numbers)
numbers.sort(reverse=True)
print("Sorted descending:", numbers)
print()

# Slicing
print("8. SLICING (getting parts):")
print("-" * 80)
items = ["a", "b", "c", "d", "e", "f"]
print("Original:", items)
print("First 3 [:3]:", items[:3])
print("Last 2 [-2:]:", items[-2:])
print("Middle [2:5]:", items[2:5])
print("Every 2nd [::2]:", items[::2])
print("Reversed [::-1]:", items[::-1])
print()

print("=" * 80)
print(" 🎉 LISTS MASTERED! Try changing values above!")
print("=" * 80)`,
                explanation: `🚀 <strong>LIST MASTERY COMPLETE!</strong><br><br>
                
<strong>What You Learned:</strong><br>
• <strong>Creating</strong> lists with []<br>
• <strong>Adding</strong> items (append, insert, extend)<br>
• <strong>Accessing</strong> items with indexes [0], [-1]<br>
• <strong>Modifying</strong> items by index<br>
• <strong>Removing</strong> items (remove, pop)<br>
• <strong>Information</strong> (len, in, count)<br>
• <strong>Sorting</strong> (sort, reverse)<br>
• <strong>Slicing</strong> to get parts [:3], [::2]<br><br>

<strong>Key Insights:</strong><br>
• Lists are MUTABLE - you CAN change them!<br>
• Index starts at 0, not 1<br>
• Negative indexes count from end<br>
• pop() returns the removed item<br>
• sort() changes original, sorted() makes new<br><br>

<strong>Try This:</strong><br>
• Add your favorite foods to cart<br>
• Practice slicing with different ranges<br>
• Try sorting a list of your own numbers<br>
• Use insert() to add items at specific positions!<br><br>

Lists are THE most used collection type! 💪`
            }
        }

        ,{
            id: "dicts-ultimate",
            title: "Dictionaries - Complete Guide",
            content: `
                <h3>📖 Dictionaries - Organize Data Like a Pro!</h3>
                
                <p style="font-size: 18px; line-height: 1.9; font-weight: 500;">
                    Dictionaries store data as <strong>key-value pairs</strong>. Think of them as 
                    a real dictionary where you look up a word (key) to find its definition (value)!
                </p>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">📞</div>
                        <h4 class="beginner-tip-title">Think: Phone Book Analogy!</h4>
                    </div>
                    <ul style="margin-left: 20px; font-size: 16px; line-height: 1.8; color: var(--text-primary);">
                        <li>📱 <strong>Name</strong> (key) → Phone Number (value)</li>
                        <li>🎓 <strong>Student ID</strong> (key) → Student Info (value)</li>
                        <li>🌐 <strong>Username</strong> (key) → Profile Data (value)</li>
                    </ul>
                    <pre style="background: #000; color: #0f0; padding: 15px; border-radius: 8px; margin-top: 10px;">
# Creating a dictionary
contacts = {
    "Alice": "555-1234",
    "Bob": "555-5678",
    "Charlie": "555-9012"
}

# Looking up a value
print(contacts["Alice"])  # 555-1234</pre>
                </div>

                <div class="step-guide">
                    <h4 style="color: var(--success); font-size: 20px;">🎯 Dictionary Operations</h4>
                    
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5>Creating & Accessing</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px;">
# Creating dictionaries
student = {
    "name": "Alice",
    "age": 16,
    "grade": "A",
    "subjects": ["Math", "Science", "English"]
}

# Accessing values
print(student["name"])        # Alice
print(student["age"])         # 16

# Safe access with get()
print(student.get("grade"))   # A
print(student.get("phone", "N/A"))  # N/A (default if not found)</pre>
                        </div>
                    </div>

                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5>Adding & Changing</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px;">
# Adding new key-value pairs
student["school"] = "High School"
student["gpa"] = 3.8

# Changing existing values
student["grade"] = "A+"
student["age"] = 17

print(student)</pre>
                        </div>
                    </div>

                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5>Dictionary Methods</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px;">
# Get all keys
print(student.keys())    # dict_keys(['name', 'age', ...])

# Get all values
print(student.values())  # dict_values(['Alice', 17, ...])

# Get all key-value pairs
print(student.items())   # dict_items([('name', 'Alice'), ...])

# Remove items
del student["gpa"]       # Remove specific key
student.pop("school")    # Remove and return value
student.clear()          # Remove all items</pre>
                        </div>
                    </div>

                    <div class="step-item">
                        <div class="step-number">4</div>
                        <div class="step-content">
                            <h5>Looping Through</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px;">
# Loop through keys
for key in student:
    print(key)

# Loop through values
for value in student.values():
    print(value)

# Loop through both
for key, value in student.items():
    print(key, ":", value)</pre>
                        </div>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# DICTIONARY MASTERY PLAYGROUND!

print("=" * 80)
print(" DICTIONARIES - ORGANIZE DATA LIKE A PRO!")
print("=" * 80)
print()

# Creating a student database
print("1. CREATING A STUDENT RECORD:")
print("-" * 80)
student = {
    "name": "Alice Johnson",
    "age": 16,
    "grade": "A",
    "subjects": ["Math", "Science", "English"],
    "gpa": 3.9
}
print("Student record:", student)
print()

# Accessing data
print("2. ACCESSING DATA:")
print("-" * 80)
print("Name:", student["name"])
print("Age:", student["age"])
print("Grade:", student["grade"])
print("Subjects:", student["subjects"])
print()

# Adding new information
print("3. ADDING NEW INFORMATION:")
print("-" * 80)
student["school"] = "Springfield High"
student["graduation_year"] = 2026
print("Updated record:", student)
print()

# Modifying existing data
print("4. MODIFYING DATA:")
print("-" * 80)
student["grade"] = "A+"
student["age"] = 17
print("After updates:", student)
print()

# Using dictionary methods
print("5. DICTIONARY METHODS:")
print("-" * 80)
print("All keys:", list(student.keys()))
print("All values:", list(student.values()))
print("Number of fields:", len(student))
print()

# Looping through dictionary
print("6. LOOPING THROUGH DICTIONARY:")
print("-" * 80)
print("COMPLETE STUDENT PROFILE:")
for key, value in student.items():
    print("  " + key + ":", value)
print()

# Safe access with get()
print("7. SAFE ACCESS WITH get():")
print("-" * 80)
print("Phone:", student.get("phone", "Not provided"))
print("Email:", student.get("email", "Not provided"))
print()

print("=" * 80)
print(" 🎉 DICTIONARIES MASTERED!")
print("=" * 80)`,
                explanation: `📖 <strong>DICTIONARY MASTERY!</strong><br><br>

<strong>What You Learned:</strong><br>
• Creating dictionaries with {key: value}<br>
• Accessing values with ["key"]<br>
• Safe access with .get()<br>
• Adding & modifying data<br>
• Dictionary methods (keys, values, items)<br>
• Looping through dictionaries<br><br>

<strong>Perfect for:</strong><br>
• Student records<br>
• User profiles<br>
• Settings/config<br>
• API responses<br>
• Database records!<br><br>

Dictionaries are ESSENTIAL! 💪`
            }
        }

        ,{
            id: "tuples-complete",
            title: "Tuples - Immutable Collections",
            content: `
                <h3>📌 Tuples - Fixed Collections That Can't Change!</h3>
                
                <p style="font-size: 18px; line-height: 1.9;">
                    Tuples are like lists BUT <strong>immutable</strong> - once created, can't be changed!
                </p>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">📍</div>
                        <h4 class="beginner-tip-title">Think: GPS Coordinates!</h4>
                    </div>
                    <p style="font-size: 16px; color: var(--text-primary);">
                        Use tuples for data that should NEVER change:
                    </p>
                    <ul style="margin-left: 20px; font-size: 16px; color: var(--text-primary);">
                        <li>📍 GPS: (40.7128, -74.0060)</li>
                        <li>🎨 RGB: (255, 0, 0)</li>
                        <li>📅 Date: (2024, 12, 25)</li>
                    </ul>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>Tuples Are IMMUTABLE!</h4>
                        <pre style="background: #000; color: #f44; padding: 15px; border-radius: 8px;">
coords = (10, 20)
coords[0] = 15  # ERROR! Can't modify!

# Instead, create a new tuple
coords = (15, 20)  # ✅ New tuple</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# TUPLE PLAYGROUND!

print("=" * 80)
print(" TUPLES - IMMUTABLE COLLECTIONS!")
print("=" * 80)
print()

# GPS coordinates
nyc = (40.7128, -74.0060)
print("NYC:", nyc)
print("Latitude:", nyc[0])
print("Longitude:", nyc[1])
print()

# RGB color
red = (255, 0, 0)
print("Red color:", red)
print("R:", red[0], "G:", red[1], "B:", red[2])
print()

# Tuple unpacking
x, y = nyc
print("x =", x, "y =", y)`,
                explanation: `📌 Tuples are perfect for fixed data!`
            }
        }

        ,{
            id: "sets-complete",
            title: "Sets - Unique Collections",
            content: `
                <h3>🎯 Sets - Collections of Unique Items!</h3>
                
                <p style="font-size: 18px; line-height: 1.9;">
                    Sets store <strong>unique items only</strong> - duplicates automatically removed!
                </p>

                <div class="info-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4>Set Operations</h4>
                        <pre style="background: #000; color: #0f0; padding: 15px; border-radius: 8px;">
# Creating sets
numbers = {1, 2, 3, 2, 1}
print(numbers)  # {1, 2, 3} - duplicates removed!

# Set operations
a = {1, 2, 3, 4}
b = {3, 4, 5, 6}

print(a | b)  # Union: {1, 2, 3, 4, 5, 6}
print(a & b)  # Intersection: {3, 4}
print(a - b)  # Difference: {1, 2}</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# SET PLAYGROUND!

# Remove duplicates
numbers = [1, 2, 2, 3, 3, 3, 4]
unique = set(numbers)
print("Original:", numbers)
print("Unique:", unique)
print()

# Set operations
set_a = {1, 2, 3, 4}
set_b = {3, 4, 5, 6}

print("A:", set_a)
print("B:", set_b)
print("Union:", set_a | set_b)
print("Intersection:", set_a & set_b)
print("Difference:", set_a - set_b)`,
                explanation: `🎯 Sets are perfect for unique items!`
            }
        }

        ,{
            id: "none-complete",
            title: "None - Null Values",
            content: `
                <h3>⭕ None - Representing "Nothing"</h3>
                
                <p style="font-size: 18px;">
                    <code>None</code> represents the absence of a value.
                </p>

                <div class="info-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <pre style="background: #000; color: #0f0; padding: 15px; border-radius: 8px;">
result = None  # No result yet

if result is None:
    print("No result")

# Common uses
middle_name = None  # Person has no middle name
error = None        # No error occurred</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# NONE EXAMPLE

result = None
print("Result:", result)
print("Type:", type(result))

if result is None:
    print("Result is None!")`,
                explanation: `⭕ None represents missing/empty values!`
            }
        }

        ,{
            id: "type-conversion",
            title: "Type Conversion - Changing Types",
            content: `
                <h3>🔄 Type Conversion - Essential Skill!</h3>
                
                <p style="font-size: 18px; line-height: 1.9;">
                    Convert between types using: int(), float(), str(), bool()
                </p>

                <div class="step-guide">
                    <h4 style="color: var(--success);">Common Conversions</h4>
                    
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5>String to Number</h5>
                            <pre style="background: #000; color: #0f0; padding: 15px; border-radius: 8px;">
age = int("16")        # "16" → 16
price = float("19.99") # "19.99" → 19.99</pre>
                        </div>
                    </div>

                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5>Number to String</h5>
                            <pre style="background: #000; color: #0f0; padding: 15px; border-radius: 8px;">
num = 42
text = str(num)  # 42 → "42"</pre>
                        </div>
                    </div>

                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5>To Boolean</h5>
                            <pre style="background: #000; color: #0f0; padding: 15px; border-radius: 8px;">
bool(0)      # False
bool(1)      # True
bool("")     # False
bool("Hi")   # True</pre>
                        </div>
                    </div>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>Common Errors!</h4>
                        <pre style="background: #000; color: #f44; padding: 15px; border-radius: 8px;">
int("hello")    # ERROR!
int("3.14")     # ERROR! Use float() first</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# TYPE CONVERSION PLAYGROUND!

print("=== STRING TO NUMBER ===")
age_str = "16"
age_num = int(age_str)
print("String:", age_str, type(age_str))
print("Number:", age_num, type(age_num))
print("Can do math:", age_num + 1)
print()

print("=== NUMBER TO STRING ===")
score = 95
score_str = str(score)
print("Number:", score, type(score))
print("String:", score_str, type(score_str))
print("Concatenate:", "Score: " + score_str)
print()

print("=== TO BOOLEAN ===")
print("bool(0):", bool(0))
print("bool(1):", bool(1))
print('bool(""):', bool(""))
print('bool("Hi"):', bool("Hi"))`,
                explanation: `🔄 Type conversion is essential for working with different data!`
            }
        }

    ],

    practiceExercises: [
        {
            id: "ex1",
            difficulty: "Easy",
            title: "Exercise 1: Type Detective",
            description: "Identify data types.",
            instructions: `
                <p style="font-size: 16px;">
                    Print value and type for each variable.
                </p>
            `,
            starterCode: `# Type Detective!

name = "Alice"
age = 16
height = 5.6
is_student = True
grades = [95, 87]

# Print each with type
`,
            solution: `# Type Detective - SOLUTION!

name = "Alice"
age = 16
height = 5.6
is_student = True
grades = [95, 87]

print("name:", name, type(name))
print("age:", age, type(age))
print("height:", height, type(height))
print("is_student:", is_student, type(is_student))
print("grades:", grades, type(grades))`,
            explanation: "Perfect! Identified all types!"
        },

        {
            id: "ex2",
            difficulty: "Easy",
            title: "Exercise 2: String Practice",
            description: "String operations.",
            instructions: `
                <p style="font-size: 16px;">
                    Perform string operations.
                </p>
            `,
            starterCode: `# String Practice!

word = "python"

# Make uppercase
# Get length
# Get first char
# Get last 3 chars
`,
            solution: `# String Practice - SOLUTION!

word = "python"

print("Original:", word)
print("Uppercase:", word.upper())
print("Length:", len(word))
print("First:", word[0])
print("Last 3:", word[-3:])`,
            explanation: "Great! String methods mastered!"
        },

        {
            id: "ex3",
            difficulty: "Medium",
            title: "Exercise 3: Calculator",
            description: "Math operations.",
            instructions: `
                <p style="font-size: 16px;">
                    Perform all math operations.
                </p>
            `,
            starterCode: `# Calculator!

a = 20
b = 3

# Print all operations
`,
            solution: `# Calculator - SOLUTION!

a = 20
b = 3

print("a =", a, "b =", b)
print("Add:", a + b)
print("Subtract:", a - b)
print("Multiply:", a * b)
print("Divide:", a / b)
print("Int Divide:", a // b)
print("Remainder:", a % b)
print("Power:", a ** b)`,
            explanation: "Excellent! All operations done!"
        },

        {
            id: "ex4",
            difficulty: "Medium",
            title: "Exercise 4: Login System",
            description: "Boolean logic practice.",
            instructions: `
                <p style="font-size: 16px;">
                    Check if login is successful.
                </p>
            `,
            starterCode: `# Login System!

username = "alice"
password = "pass123"
correct_user = "alice"
correct_pass = "pass123"

# Check if both correct
`,
            solution: `# Login System - SOLUTION!

username = "alice"
password = "pass123"
correct_user = "alice"
correct_pass = "pass123"

user_ok = username == correct_user
pass_ok = password == correct_pass
login_ok = user_ok and pass_ok

print("Username OK:", user_ok)
print("Password OK:", pass_ok)
print("LOGIN:", login_ok)`,
            explanation: "Perfect! Boolean logic mastered!"
        },

        {
            id: "ex5",
            difficulty: "Medium",
            title: "Exercise 5: Shopping List Manager",
            description: "Complete list operations.",
            starterCode: `# Shopping List Manager

cart = []

# Add 5 items
# Remove 1 item
# Print total items
# Print all items
`,
            solution: `cart = []

cart.append("Milk")
cart.append("Bread")
cart.append("Eggs")
cart.append("Butter")
cart.append("Cheese")

print("Cart:", cart)
cart.remove("Bread")
print("After removal:", cart)
print("Total items:", len(cart))`,
            explanation: "Perfect! List operations mastered!"
        }

        ,{
            id: "ex6",
            difficulty: "Medium",
            title: "Exercise 6: Student Database",
            description: "Dictionary practice.",
            starterCode: `# Create student dict with:
# name, age, grade, subjects

student = {}

# Add all fields
# Print each field
`,
            solution: `student = {
    "name": "Alice",
    "age": 16,
    "grade": "A",
    "subjects": ["Math", "Science"]
}

for key, value in student.items():
    print(key + ":", value)`,
            explanation: "Excellent! Dictionary mastered!"
        }

        ,{
            id: "ex7",
            difficulty: "Easy",
            title: "Exercise 7: Coordinates",
            description: "Tuple practice.",
            starterCode: `# Create coordinate tuple
coords = ()

# Access x and y
# Unpack values
`,
            solution: `coords = (10, 20)

print("x:", coords[0])
print("y:", coords[1])

x, y = coords
print("Unpacked x:", x, "y:", y)`,
            explanation: "Great! Tuples understood!"
        }

        ,{
            id: "ex8",
            difficulty: "Easy",
            title: "Exercise 8: Unique Numbers",
            description: "Set operations.",
            starterCode: `# Remove duplicates
numbers = [1, 2, 2, 3, 3, 3, 4]

# Convert to set
# Print unique numbers
`,
            solution: `numbers = [1, 2, 2, 3, 3, 3, 4]

unique = set(numbers)
print("Original:", numbers)
print("Unique:", unique)`,
            explanation: "Perfect! Sets mastered!"
        }

        ,{
            id: "ex9",
            difficulty: "Medium",
            title: "Exercise 9: Type Conversion Challenge",
            description: "Convert between types.",
            starterCode: `# Given string numbers
age = "16"
price = "19.99"

# Convert and do math
# age + 1
# price * 2
`,
            solution: `age = "16"
price = "19.99"

age_num = int(age)
price_num = float(price)

print("Next year:", age_num + 1)
print("Double price:", price_num * 2)`,
            explanation: "Excellent! Conversion mastered!"
        }

        ,{
            id: "ex10",
            difficulty: "Hard",
            title: "Exercise 10: Mixed Types Project",
            description: "Use multiple types together.",
            starterCode: `# Create a complete program using:
# - Lists
# - Dictionaries  
# - Type conversion

# Build a grade calculator!
`,
            solution: `# Grade Calculator

student = {
    "name": "Alice",
    "grades": [95, 87, 92, 88, 90]
}

total = sum(student["grades"])
average = total / len(student["grades"])

print("Student:", student["name"])
print("Grades:", student["grades"])
print("Average:", round(average, 2))

if average >= 90:
    print("Grade: A")
elif average >= 80:
    print("Grade: B")
else:
    print("Grade: C")`,
            explanation: "AMAZING! You combined multiple types!"
        }

        ,{
            id: "ex11",
            difficulty: "Easy",
            title: "Exercise 11: String Formatting",
            description: "Format strings properly.",
            starterCode: `name = "Alice"
age = 16
city = "NYC"

# Print a nice sentence using all variables
`,
            solution: `name = "Alice"
age = 16
city = "NYC"

message = name + " is " + str(age) + " years old and lives in " + city
print(message)

# OR using format
message2 = "{} is {} years old and lives in {}".format(name, age, city)
print(message2)`,
            explanation: "Great! String formatting learned!"
        }

        ,{
            id: "ex12",
            difficulty: "Medium",
            title: "Exercise 12: List Sorting",
            description: "Sort numbers and strings.",
            starterCode: `numbers = [5, 2, 8, 1, 9]
names = ["Charlie", "Alice", "Bob"]

# Sort both lists
# Print results
`,
            solution: `numbers = [5, 2, 8, 1, 9]
names = ["Charlie", "Alice", "Bob"]

numbers.sort()
names.sort()

print("Sorted numbers:", numbers)
print("Sorted names:", names)

# Descending
numbers.sort(reverse=True)
print("Descending:", numbers)`,
            explanation: "Perfect! Sorting mastered!"
        }

        ,{
            id: "ex13",
            difficulty: "Medium",
            title: "Exercise 13: Dictionary Lookup",
            description: "Safe dictionary access.",
            starterCode: `phone_book = {
    "Alice": "555-1234",
    "Bob": "555-5678"
}

# Safely lookup:
# - Alice (exists)
# - Charlie (doesn't exist)
`,
            solution: `phone_book = {
    "Alice": "555-1234",
    "Bob": "555-5678"
}

# Safe access with get()
alice = phone_book.get("Alice", "Not found")
charlie = phone_book.get("Charlie", "Not found")

print("Alice:", alice)
print("Charlie:", charlie)

# Check if exists
if "Bob" in phone_book:
    print("Bob exists!")`,
            explanation: "Excellent! Safe access learned!"
        }

        ,{
            id: "ex14",
            difficulty: "Hard",
            title: "Exercise 14: Data Analyzer",
            description: "Analyze a list of numbers.",
            starterCode: `numbers = [10, 20, 30, 40, 50, 20, 30, 20]

# Calculate:
# - Total count
# - Sum
# - Average
# - Max
# - Min
# - Count of 20
`,
            solution: `numbers = [10, 20, 30, 40, 50, 20, 30, 20]

print("Numbers:", numbers)
print("Count:", len(numbers))
print("Sum:", sum(numbers))
print("Average:", sum(numbers) / len(numbers))
print("Max:", max(numbers))
print("Min:", min(numbers))
print("Count of 20:", numbers.count(20))

# Unique values
unique = set(numbers)
print("Unique:", unique)`,
            explanation: "AMAZING! Data analysis complete!"
        }

        ,{
            id: "ex15",
            difficulty: "Hard",
            title: "Exercise 15: Complete Contact Manager",
            description: "Build a mini contact management system.",
            starterCode: `# Build a contact manager with:
# - List of contacts (dicts)
# - Add contact
# - Find contact
# - List all

contacts = []

# Your code here!
`,
            solution: `contacts = []

# Add contacts
contacts.append({
    "name": "Alice",
    "phone": "555-1234",
    "email": "alice@email.com"
})

contacts.append({
    "name": "Bob",
    "phone": "555-5678",
    "email": "bob@email.com"
})

print("=== ALL CONTACTS ===")
for contact in contacts:
    print("Name:", contact["name"])
    print("Phone:", contact["phone"])
    print("Email:", contact["email"])
    print("-" * 30)

# Find a contact
search_name = "Alice"
for contact in contacts:
    if contact["name"] == search_name:
        print("Found:", contact)
        break`,
            explanation: "🎉 ULTIMATE PROJECT COMPLETE! You combined ALL types!"
        }
    ],


    summary: `
        <h3>🎯 Summary: Data Types Mastered!</h3>
        
        <div class="beginner-tip">
            <div class="beginner-tip-header">
                <div class="beginner-tip-icon">🎉</div>
                <h4 class="beginner-tip-title">Congratulations!</h4>
            </div>
            <p style="font-size: 17px; line-height: 1.8; color: var(--text-primary);">
                You've mastered Python data types!
            </p>
            <ul style="margin-left: 20px; font-size: 16px; line-height: 1.8; color: var(--text-primary);">
                <li>📝 <strong>Strings</strong> - "Hello"</li>
                <li>🔢 <strong>Integers</strong> - 42</li>
                <li>💰 <strong>Floats</strong> - 3.14</li>
                <li>✓ <strong>Booleans</strong> - True/False</li>
            </ul>
        </div>
    `
};

console.log("✅ Data Types ULTIMATE module loaded!");