// 🗂️🗂️🗂️ PYTHON ARRAYS – ULTIMATE COMPREHENSIVE GUIDE 🗂️🗂️🗂️
// Covering: array module, NumPy arrays, and List vs Array comparison
// Featuring: Raj's Data Science Lab, 6 Sections, SVG Diagrams, 20 Exercises!

var arrays = {
    title: "Python Arrays – Complete Mastery",
    description: "Master Python Arrays with Raj's Data Science Lab!",
    breadcrumb: ["Data Structures", "Arrays"],

    sections: [

        // ─── SECTION 1: INTRO ─────────────────────────────────────
        {
            id: "arrays-story-intro",
            title: "🔬 Raj's Data Science Lab – Introduction to Arrays",
            content: `
                <h3>🔬 Raj's Data Science Lab – When Lists Aren't Enough!</h3>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">🔬</div>
                        <h4 class="beginner-tip-title">Meet Raj – A Data Scientist Who Needs Arrays!</h4>
                    </div>
                    <p style="font-size:18px;line-height:1.9;color:var(--text-primary);">
                        Raj is a 22-year-old data scientist analysing sensor data from thousands of
                        IoT devices. His lists hold millions of temperature readings, and he
                        discovered that Python has two better tools for numeric data:
                        the <strong>array module</strong> and <strong>NumPy arrays</strong>!
                    </p>
                    <ul style="margin-left:20px;font-size:16px;line-height:1.8;color:var(--text-primary);margin-top:10px;">
                        <li>📋 <strong>Python list</strong> — flexible, any types, but slower for math</li>
                        <li>🗂️ <strong>array module</strong> — typed, memory-efficient, C-speed for numbers</li>
                        <li>⚡ <strong>NumPy array</strong> — vectorised math, broadcasting, scientific computing</li>
                    </ul>
                    <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;margin-top:10px;font-size:14px;">
# ❌ Raj's first attempt — lists for sensor data:
temps = [22.5, 23.1, 21.8, 24.0]   # mixed types allowed (waste!)
doubled = [t * 2 for t in temps]    # slow loop for 1 million readings

# ✅ The array module way (typed, compact):
from array import array
temps = array("f", [22.5, 23.1, 21.8, 24.0])  # float32 only = 4× less memory!</pre>
                </div>

                <div class="visual-container">
                    <h4>🗂️ List vs Array vs NumPy – When to Use What</h4>
                    <svg viewBox="0 0 900 540" style="max-width:100%;height:auto;">
                        <rect width="900" height="540" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="24" font-weight="bold">
                            List vs array vs NumPy – Side by Side
                        </text>

                        <!-- List -->
                        <rect x="30" y="60" width="260" height="450" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="12"/>
                        <text x="160" y="90" text-anchor="middle" fill="#3b82f6" font-size="17" font-weight="bold">📋 List</text>
                        <text x="160" y="112" text-anchor="middle" fill="#94a3b8" font-size="12">Built-in, no import</text>
                        <text x="50" y="145" fill="#e2e8f0" font-size="13">✅ Any type mixed</text>
                        <text x="50" y="168" fill="#e2e8f0" font-size="13">✅ Easy to use</text>
                        <text x="50" y="191" fill="#e2e8f0" font-size="13">✅ append/insert/pop</text>
                        <text x="50" y="214" fill="#e2e8f0" font-size="13">❌ Slow math ops</text>
                        <text x="50" y="237" fill="#e2e8f0" font-size="13">❌ More memory</text>
                        <text x="50" y="260" fill="#e2e8f0" font-size="13">❌ No vectorise</text>
                        <rect x="45" y="280" width="200" height="200" fill="#0f172a" stroke="#3b82f6" stroke-width="2" rx="8"/>
                        <text x="145" y="308" text-anchor="middle" fill="#3b82f6" font-size="13" font-weight="bold">Use When:</text>
                        <text x="60" y="335" fill="#e2e8f0" font-size="12">• Mixed data types</text>
                        <text x="60" y="358" fill="#e2e8f0" font-size="12">• Small collections</text>
                        <text x="60" y="381" fill="#e2e8f0" font-size="12">• Need mutability</text>
                        <text x="60" y="404" fill="#e2e8f0" font-size="12">• General purpose</text>
                        <text x="60" y="427" fill="#e2e8f0" font-size="12">• append/pop needed</text>

                        <!-- array -->
                        <rect x="320" y="60" width="260" height="450" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="12"/>
                        <text x="450" y="90" text-anchor="middle" fill="#10b981" font-size="17" font-weight="bold">🗂️ array Module</text>
                        <text x="450" y="112" text-anchor="middle" fill="#94a3b8" font-size="12">from array import array</text>
                        <text x="340" y="145" fill="#e2e8f0" font-size="13">✅ Single type (fast)</text>
                        <text x="340" y="168" fill="#e2e8f0" font-size="13">✅ Less memory</text>
                        <text x="340" y="191" fill="#e2e8f0" font-size="13">✅ C-speed storage</text>
                        <text x="340" y="214" fill="#e2e8f0" font-size="13">✅ append/pop/insert</text>
                        <text x="340" y="237" fill="#e2e8f0" font-size="13">❌ No vectorised math</text>
                        <text x="340" y="260" fill="#e2e8f0" font-size="13">❌ Must pick type code</text>
                        <rect x="335" y="280" width="200" height="200" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="8"/>
                        <text x="435" y="308" text-anchor="middle" fill="#10b981" font-size="13" font-weight="bold">Use When:</text>
                        <text x="350" y="335" fill="#e2e8f0" font-size="12">• Large numeric data</text>
                        <text x="350" y="358" fill="#e2e8f0" font-size="12">• Memory matters</text>
                        <text x="350" y="381" fill="#e2e8f0" font-size="12">• No NumPy available</text>
                        <text x="350" y="404" fill="#e2e8f0" font-size="12">• Binary I/O</text>
                        <text x="350" y="427" fill="#e2e8f0" font-size="12">• Simple 1D numbers</text>

                        <!-- NumPy -->
                        <rect x="610" y="60" width="260" height="450" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="12"/>
                        <text x="740" y="90" text-anchor="middle" fill="#f59e0b" font-size="17" font-weight="bold">⚡ NumPy array</text>
                        <text x="740" y="112" text-anchor="middle" fill="#94a3b8" font-size="12">import numpy as np</text>
                        <text x="630" y="145" fill="#e2e8f0" font-size="13">✅ Vectorised math</text>
                        <text x="630" y="168" fill="#e2e8f0" font-size="13">✅ Broadcasting</text>
                        <text x="630" y="191" fill="#e2e8f0" font-size="13">✅ Multi-dimensional</text>
                        <text x="630" y="214" fill="#e2e8f0" font-size="13">✅ Scientific tools</text>
                        <text x="630" y="237" fill="#e2e8f0" font-size="13">✅ Slicing, masking</text>
                        <text x="630" y="260" fill="#e2e8f0" font-size="13">❌ Needs install</text>
                        <rect x="625" y="280" width="200" height="200" fill="#0f172a" stroke="#f59e0b" stroke-width="2" rx="8"/>
                        <text x="725" y="308" text-anchor="middle" fill="#f59e0b" font-size="13" font-weight="bold">Use When:</text>
                        <text x="640" y="335" fill="#e2e8f0" font-size="12">• Data science/ML</text>
                        <text x="640" y="358" fill="#e2e8f0" font-size="12">• Matrix operations</text>
                        <text x="640" y="381" fill="#e2e8f0" font-size="12">• Signal processing</text>
                        <text x="640" y="404" fill="#e2e8f0" font-size="12">• Statistics</text>
                        <text x="640" y="427" fill="#e2e8f0" font-size="12">• Image processing</text>
                    </svg>
                </div>
            `,
            interactiveExample: {
                code: `# RAJ'S DATA SCIENCE LAB – ARRAY INTRODUCTION

import array
import sys

print("=" * 65)
print("🔬 RAJ'S DATA SCIENCE LAB – ARRAYS INTRO")
print("=" * 65)
print()

# Compare: list vs array module memory usage
sensor_data_list  = list(range(1000))        # Python list
sensor_data_array = array.array("i", range(1000))  # int array

list_size  = sys.getsizeof(sensor_data_list)
array_size = sys.getsizeof(sensor_data_array)

print("MEMORY COMPARISON (1000 integers):")
print(f"  Python list:   {list_size:,} bytes")
print(f"  array module:  {array_size:,} bytes")
print(f"  Savings: {list_size - array_size:,} bytes ({(1-array_size/list_size)*100:.0f}% less!)")
print()

# array module basics
print("ARRAY MODULE BASICS:")
temps = array.array("f", [22.5, 23.1, 21.8, 24.0, 20.9])
print(f"  temps = {temps}")
print(f"  Type code: 'f' (float32)")
print(f"  Length: {len(temps)}")
print(f"  temps[0]: {temps[0]}")
print(f"  temps[-1]: {temps[-1]}")
print()

# Type codes
print("AVAILABLE TYPE CODES:")
codes = [
    ("b", "signed int8 (-128 to 127)"),
    ("B", "unsigned int8 (0 to 255)"),
    ("i", "signed int32"),
    ("I", "unsigned int32"),
    ("f", "float32"),
    ("d", "float64"),
]
for code, desc in codes:
    print(f"  '{code}' → {desc}")
print()
print("Rule: use array module for large numbers, numpy for math!")`,
                explanation: `🔬 <strong>Array Introduction Complete!</strong><br><br>

<strong>3 Choices for Sequences:</strong><br>
• List — flexible, any types<br>
• array module — typed, memory efficient<br>
• NumPy — vectorised math powerhouse<br><br>

<strong>Raj's Rule:</strong><br>
"For data science, NumPy is king!" 🔬`
            }
        },

        // ─── SECTION 2: ARRAY MODULE ──────────────────────────────
        {
            id: "array-module",
            title: "🗂️ The array Module – Typed Arrays",
            content: `
                <h3>🗂️ Python's Built-in array Module</h3>

                <p style="font-size:18px;line-height:1.9;font-weight:500;">
                    The <code>array</code> module provides a typed array — all items must be the same
                    numeric type. It uses far less memory than a list and is perfect for
                    storing large sequences of sensor readings or binary data!
                </p>

                <div class="visual-container">
                    <h4>🗂️ array Module – Type Codes & Operations</h4>
                    <svg viewBox="0 0 900 640" style="max-width:100%;height:auto;">
                        <rect width="900" height="640" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">array Module – Complete Reference</text>

                        <!-- Type codes table -->
                        <rect x="50" y="55" width="800" height="260" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="12"/>
                        <text x="450" y="83" text-anchor="middle" fill="#10b981" font-size="17" font-weight="bold">Type Code Reference</text>

                        <!-- Header row -->
                        <rect x="70" y="92" width="760" height="34" fill="#0f172a" stroke="#10b981" stroke-width="1" rx="4"/>
                        <text x="130" y="114" text-anchor="middle" fill="#10b981" font-size="12" font-weight="bold">Code</text>
                        <text x="280" y="114" text-anchor="middle" fill="#10b981" font-size="12" font-weight="bold">C Type</text>
                        <text x="470" y="114" text-anchor="middle" fill="#10b981" font-size="12" font-weight="bold">Python Type</text>
                        <text x="680" y="114" text-anchor="middle" fill="#10b981" font-size="12" font-weight="bold">Min Bytes</text>

                        <!-- Rows -->
                        <rect x="70" y="132" width="760" height="26" fill="#1e293b" rx="3"/>
                        <text x="130" y="150" text-anchor="middle" fill="#f59e0b" font-size="13" font-weight="bold">'b'</text>
                        <text x="280" y="150" text-anchor="middle" fill="#e2e8f0" font-size="12">signed char</text>
                        <text x="470" y="150" text-anchor="middle" fill="#e2e8f0" font-size="12">int (-128 to 127)</text>
                        <text x="680" y="150" text-anchor="middle" fill="#e2e8f0" font-size="12">1</text>

                        <rect x="70" y="162" width="760" height="26" fill="#0f172a" rx="3"/>
                        <text x="130" y="180" text-anchor="middle" fill="#f59e0b" font-size="13" font-weight="bold">'B'</text>
                        <text x="280" y="180" text-anchor="middle" fill="#e2e8f0" font-size="12">unsigned char</text>
                        <text x="470" y="180" text-anchor="middle" fill="#e2e8f0" font-size="12">int (0 to 255)</text>
                        <text x="680" y="180" text-anchor="middle" fill="#e2e8f0" font-size="12">1</text>

                        <rect x="70" y="192" width="760" height="26" fill="#1e293b" rx="3"/>
                        <text x="130" y="210" text-anchor="middle" fill="#3b82f6" font-size="13" font-weight="bold">'h'</text>
                        <text x="280" y="210" text-anchor="middle" fill="#e2e8f0" font-size="12">signed short</text>
                        <text x="470" y="210" text-anchor="middle" fill="#e2e8f0" font-size="12">int (-32768 to 32767)</text>
                        <text x="680" y="210" text-anchor="middle" fill="#e2e8f0" font-size="12">2</text>

                        <rect x="70" y="222" width="760" height="26" fill="#0f172a" rx="3"/>
                        <text x="130" y="240" text-anchor="middle" fill="#3b82f6" font-size="13" font-weight="bold">'i'</text>
                        <text x="280" y="240" text-anchor="middle" fill="#e2e8f0" font-size="12">signed int</text>
                        <text x="470" y="240" text-anchor="middle" fill="#e2e8f0" font-size="12">int (-2B to 2B)</text>
                        <text x="680" y="240" text-anchor="middle" fill="#e2e8f0" font-size="12">2</text>

                        <rect x="70" y="252" width="760" height="26" fill="#1e293b" rx="3"/>
                        <text x="130" y="270" text-anchor="middle" fill="#ec4899" font-size="13" font-weight="bold">'l'</text>
                        <text x="280" y="270" text-anchor="middle" fill="#e2e8f0" font-size="12">signed long</text>
                        <text x="470" y="270" text-anchor="middle" fill="#e2e8f0" font-size="12">int (large)</text>
                        <text x="680" y="270" text-anchor="middle" fill="#e2e8f0" font-size="12">4</text>

                        <rect x="70" y="282" width="760" height="26" fill="#0f172a" rx="3"/>
                        <text x="130" y="300" text-anchor="middle" fill="#10b981" font-size="13" font-weight="bold">'f'</text>
                        <text x="280" y="300" text-anchor="middle" fill="#e2e8f0" font-size="12">float</text>
                        <text x="470" y="300" text-anchor="middle" fill="#e2e8f0" font-size="12">float (single precision)</text>
                        <text x="680" y="300" text-anchor="middle" fill="#e2e8f0" font-size="12">4</text>

                        <rect x="70" y="312" width="760" height="26" fill="#1e293b" rx="3"/>
                        <text x="130" y="330" text-anchor="middle" fill="#10b981" font-size="13" font-weight="bold">'d'</text>
                        <text x="280" y="330" text-anchor="middle" fill="#e2e8f0" font-size="12">double</text>
                        <text x="470" y="330" text-anchor="middle" fill="#e2e8f0" font-size="12">float (double precision)</text>
                        <text x="680" y="330" text-anchor="middle" fill="#e2e8f0" font-size="12">8</text>

                        <!-- Methods -->
                        <rect x="50" y="335" width="800" height="280" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="12"/>
                        <text x="450" y="363" text-anchor="middle" fill="#3b82f6" font-size="17" font-weight="bold">array Module Methods</text>

                        <text x="80" y="393" fill="#10b981" font-size="14" font-weight="bold">.append(x)</text>
                        <text x="260" y="393" fill="#e2e8f0" font-size="13" font-family="monospace">Add x to end (must match type code!)</text>

                        <text x="80" y="423" fill="#3b82f6" font-size="14" font-weight="bold">.extend(iterable)</text>
                        <text x="260" y="423" fill="#e2e8f0" font-size="13" font-family="monospace">Add multiple items</text>

                        <text x="80" y="453" fill="#f59e0b" font-size="14" font-weight="bold">.insert(i, x)</text>
                        <text x="260" y="453" fill="#e2e8f0" font-size="13" font-family="monospace">Insert at index i</text>

                        <text x="80" y="483" fill="#ef4444" font-size="14" font-weight="bold">.remove(x)</text>
                        <text x="260" y="483" fill="#e2e8f0" font-size="13" font-family="monospace">Remove first occurrence of x</text>

                        <text x="80" y="513" fill="#ec4899" font-size="14" font-weight="bold">.pop(i)</text>
                        <text x="260" y="513" fill="#e2e8f0" font-size="13" font-family="monospace">Remove and return item at index i</text>

                        <text x="80" y="543" fill="#8b5cf6" font-size="14" font-weight="bold">.tolist()</text>
                        <text x="260" y="543" fill="#e2e8f0" font-size="13" font-family="monospace">Convert to Python list</text>

                        <text x="80" y="573" fill="#06b6d4" font-size="14" font-weight="bold">.tobytes() / .frombytes()</text>
                        <text x="260" y="573" fill="#e2e8f0" font-size="13" font-family="monospace">Binary I/O conversion</text>

                        <text x="80" y="603" fill="#f97316" font-size="14" font-weight="bold">.reverse()</text>
                        <text x="260" y="603" fill="#e2e8f0" font-size="13" font-family="monospace">Reverse in-place</text>
                    </svg>
                </div>
            `,
            interactiveExample: {
                code: `# ARRAY MODULE – ALL METHODS DEMONSTRATED

from array import array
import sys

print("=" * 65)
print("🗂️  ARRAY MODULE – COMPLETE DEMO")
print("=" * 65)
print()

# Create arrays with different type codes
int_arr   = array("i", [10, 20, 30, 40, 50])
float_arr = array("f", [1.1, 2.2, 3.3, 4.4])
byte_arr  = array("B", [0, 127, 255, 64, 128])

print("CREATING ARRAYS:")
print(f"  int   ('i'): {int_arr}")
print(f"  float ('f'): {float_arr}")
print(f"  byte  ('B'): {byte_arr}")
print(f"  typecode: {int_arr.typecode}")
print(f"  itemsize: {int_arr.itemsize} bytes per item")
print()

# Indexing and slicing (same as list!)
print("INDEXING & SLICING:")
print(f"  int_arr[0]:   {int_arr[0]}")
print(f"  int_arr[-1]:  {int_arr[-1]}")
print(f"  int_arr[1:4]: {int_arr[1:4]}")
print(f"  int_arr[::-1]:{int_arr[::-1]}")
print()

# Modification
print("MODIFYING:")
int_arr.append(60)
print(f"  After append(60): {int_arr}")

int_arr.insert(0, 5)
print(f"  After insert(0,5):{int_arr}")

int_arr.remove(30)
print(f"  After remove(30): {int_arr}")

popped = int_arr.pop()
print(f"  After pop():      {int_arr}  (removed {popped})")
print()

# Type safety — can't mix types!
try:
    int_arr.append(3.14)   # float into int array!
except TypeError as e:
    print(f"Type safety: {e}")
print()

# Memory comparison
n = 100000
list_data  = list(range(n))
array_data = array("i", range(n))
print(f"MEMORY ({n:,} ints):")
print(f"  list:  {sys.getsizeof(list_data):,} bytes")
print(f"  array: {sys.getsizeof(array_data):,} bytes")
print(f"  Ratio: {sys.getsizeof(list_data)/sys.getsizeof(array_data):.1f}x more memory for list")
print()

# Convert to/from list
as_list  = int_arr.tolist()
print(f"  .tolist(): {as_list} (type: {type(as_list)})")

# Binary bytes
as_bytes = array("i", [1, 2, 3]).tobytes()
print(f"  .tobytes(): {as_bytes}")`,
                explanation: `🗂️ <strong>array Module Mastered!</strong><br><br>

<strong>Creating:</strong><br>
<code>array("i", [1,2,3])</code> — int<br>
<code>array("f", [1.1,2.2])</code> — float<br>
<code>array("d", [...])</code> — double<br><br>

<strong>Same as list methods:</strong><br>
append, insert, remove, pop, extend<br><br>

<strong>Raj's Key Insight:</strong><br>
"array uses 4× less memory than list for numbers!" 🔬`
            }
        },

        // ─── SECTION 3: NUMPY INTRODUCTION ───────────────────────
        {
            id: "numpy-introduction",
            title: "⚡ NumPy Arrays – Vectorised Computing",
            content: `
                <h3>⚡ NumPy Arrays – The Foundation of Data Science</h3>

                <p style="font-size:18px;line-height:1.9;font-weight:500;">
                    NumPy (Numerical Python) provides the <code>ndarray</code> — an n-dimensional
                    array that supports vectorised math, broadcasting, and dozens of scientific
                    functions. It's the engine behind pandas, scikit-learn, TensorFlow, and
                    almost every Python data science library!
                </p>

                <div class="visual-container">
                    <h4>⚡ NumPy Array – Visual Anatomy</h4>
                    <svg viewBox="0 0 900 560" style="max-width:100%;height:auto;">
                        <rect width="900" height="560" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">NumPy ndarray – Dimensions &amp; Attributes</text>

                        <!-- 1D array -->
                        <rect x="50" y="60" width="800" height="100" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="80" y="90" fill="#10b981" font-size="15" font-weight="bold">1D Array (Vector):  a = np.array([10, 20, 30, 40, 50])</text>
                        <rect x="80"  y="100" width="80" height="40" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="4"/>
                        <rect x="180" y="100" width="80" height="40" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="4"/>
                        <rect x="280" y="100" width="80" height="40" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="4"/>
                        <rect x="380" y="100" width="80" height="40" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="4"/>
                        <rect x="480" y="100" width="80" height="40" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="4"/>
                        <text x="120" y="125" text-anchor="middle" fill="#10b981" font-size="14">10</text>
                        <text x="220" y="125" text-anchor="middle" fill="#10b981" font-size="14">20</text>
                        <text x="320" y="125" text-anchor="middle" fill="#10b981" font-size="14">30</text>
                        <text x="420" y="125" text-anchor="middle" fill="#10b981" font-size="14">40</text>
                        <text x="520" y="125" text-anchor="middle" fill="#10b981" font-size="14">50</text>
                        <text x="620" y="100" fill="#94a3b8" font-size="12">shape=(5,)  ndim=1</text>
                        <text x="620" y="120" fill="#94a3b8" font-size="12">dtype=int64  size=5</text>
                        <text x="620" y="140" fill="#94a3b8" font-size="12">a[2] = 30  a[1:4]=[20,30,40]</text>

                        <!-- 2D array -->
                        <rect x="50" y="180" width="800" height="160" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="10"/>
                        <text x="80" y="208" fill="#3b82f6" font-size="15" font-weight="bold">2D Array (Matrix):  b = np.array([[1,2,3],[4,5,6]])</text>
                        <rect x="80"  y="220" width="60" height="35" fill="#0f172a" stroke="#3b82f6" stroke-width="2" rx="3"/>
                        <rect x="150" y="220" width="60" height="35" fill="#0f172a" stroke="#3b82f6" stroke-width="2" rx="3"/>
                        <rect x="220" y="220" width="60" height="35" fill="#0f172a" stroke="#3b82f6" stroke-width="2" rx="3"/>
                        <text x="110" y="242" text-anchor="middle" fill="#3b82f6" font-size="13">1</text>
                        <text x="180" y="242" text-anchor="middle" fill="#3b82f6" font-size="13">2</text>
                        <text x="250" y="242" text-anchor="middle" fill="#3b82f6" font-size="13">3</text>
                        <rect x="80"  y="265" width="60" height="35" fill="#0f172a" stroke="#3b82f6" stroke-width="2" rx="3"/>
                        <rect x="150" y="265" width="60" height="35" fill="#0f172a" stroke="#3b82f6" stroke-width="2" rx="3"/>
                        <rect x="220" y="265" width="60" height="35" fill="#0f172a" stroke="#3b82f6" stroke-width="2" rx="3"/>
                        <text x="110" y="287" text-anchor="middle" fill="#3b82f6" font-size="13">4</text>
                        <text x="180" y="287" text-anchor="middle" fill="#3b82f6" font-size="13">5</text>
                        <text x="250" y="287" text-anchor="middle" fill="#3b82f6" font-size="13">6</text>
                        <text x="340" y="230" fill="#94a3b8" font-size="12">shape=(2,3)  ndim=2</text>
                        <text x="340" y="252" fill="#94a3b8" font-size="12">rows=2, cols=3</text>
                        <text x="340" y="274" fill="#94a3b8" font-size="12">b[0,2] = 3</text>
                        <text x="340" y="296" fill="#94a3b8" font-size="12">b[1,:] = [4,5,6]  (row 1)</text>
                        <text x="340" y="318" fill="#94a3b8" font-size="12">b[:,2] = [3,6]    (col 2)</text>

                        <!-- Key attributes -->
                        <rect x="50" y="360" width="800" height="180" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="10"/>
                        <text x="450" y="390" text-anchor="middle" fill="#f59e0b" font-size="16" font-weight="bold">Key NumPy Array Attributes</text>

                        <text x="80" y="420" fill="#10b981" font-size="14" font-weight="bold">.shape</text>
                        <text x="200" y="420" fill="#e2e8f0" font-size="13" font-family="monospace">tuple of dimensions: (5,) for 1D, (2,3) for 2D</text>

                        <text x="80" y="450" fill="#3b82f6" font-size="14" font-weight="bold">.ndim</text>
                        <text x="200" y="450" fill="#e2e8f0" font-size="13" font-family="monospace">number of dimensions: 1, 2, 3...</text>

                        <text x="80" y="480" fill="#f59e0b" font-size="14" font-weight="bold">.dtype</text>
                        <text x="200" y="480" fill="#e2e8f0" font-size="13" font-family="monospace">data type: int64, float32, float64, bool...</text>

                        <text x="80" y="510" fill="#ec4899" font-size="14" font-weight="bold">.size</text>
                        <text x="200" y="510" fill="#e2e8f0" font-size="13" font-family="monospace">total number of elements</text>

                        <text x="450" y="420" fill="#8b5cf6" font-size="14" font-weight="bold">.T</text>
                        <text x="520" y="420" fill="#e2e8f0" font-size="13" font-family="monospace">transpose (flip rows ↔ cols)</text>

                        <text x="450" y="450" fill="#06b6d4" font-size="14" font-weight="bold">.itemsize</text>
                        <text x="570" y="450" fill="#e2e8f0" font-size="13" font-family="monospace">bytes per element</text>

                        <text x="450" y="480" fill="#f97316" font-size="14" font-weight="bold">.nbytes</text>
                        <text x="570" y="480" fill="#e2e8f0" font-size="13" font-family="monospace">total memory in bytes</text>

                        <text x="450" y="510" fill="#14b8a6" font-size="14" font-weight="bold">.reshape()</text>
                        <text x="570" y="510" fill="#e2e8f0" font-size="13" font-family="monospace">change shape without copying data</text>
                    </svg>
                </div>

                <div class="info-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4>NumPy's Killer Feature: Vectorised Operations!</h4>
                        <pre style="background:#000;color:#0f0;padding:14px;border-radius:8px;font-size:14px;">
import numpy as np

temps = np.array([22.5, 23.1, 21.8, 24.0, 20.9])

# ❌ Old Python way: loop over each element
doubled_list = [t * 2 for t in temps]   # slow for millions

# ✅ NumPy vectorised: operates on ALL at once!
doubled = temps * 2                      # [45.0, 46.2, 43.6, ...]
celsius_to_f = temps * 9/5 + 32         # broadcast formula!
above_22 = temps[temps > 22]            # boolean masking!
mean = np.mean(temps)                   # built-in stats
std  = np.std(temps)</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# NUMPY ARRAYS – VECTORISED COMPUTING

import sys

# Simulating NumPy operations using the array module
# (NumPy may not be available in all browser environments)
from array import array
import math

print("=" * 65)
print("⚡ ARRAY VECTORISED OPERATIONS DEMO")
print("=" * 65)
print()

# SIMULATING key NumPy concepts with pure Python

# 1. Vectorised math (normally one line in NumPy)
temps_raw = [22.5, 23.1, 21.8, 24.0, 20.9, 22.0, 25.3]
temps = array("f", temps_raw)

print("SENSOR TEMPERATURE READINGS:")
print(f"  Raw: {list(temps)}")
print()

# 'Vectorised' operations
doubled   = array("f", [t * 2 for t in temps])
cel_to_f  = array("f", [t * 9/5 + 32 for t in temps])
normalised= array("f", [(t - min(temps)) / (max(temps) - min(temps)) for t in temps])

print(f"  Doubled:    {[round(x,1) for x in doubled]}")
print(f"  Celsius→F:  {[round(x,1) for x in cel_to_f]}")
print(f"  Normalised: {[round(x,2) for x in normalised]}")
print()

# 2. Boolean masking (filtering)
threshold  = 22.5
above_avg  = [t for t in temps if t > threshold]
below_avg  = [t for t in temps if t <= threshold]
print(f"BOOLEAN MASKING (threshold={threshold}):")
print(f"  Above: {above_avg}")
print(f"  Below: {below_avg}")
print()

# 3. Statistical functions
n      = len(temps)
mean   = sum(temps) / n
sq_sum = sum((t - mean)**2 for t in temps)
std    = math.sqrt(sq_sum / n)
print("STATISTICS:")
print(f"  Count: {n}")
print(f"  Mean:  {mean:.2f}°C")
print(f"  Max:   {max(temps):.2f}°C")
print(f"  Min:   {min(temps):.2f}°C")
print(f"  Std:   {std:.2f}°C")
print(f"  Range: {max(temps)-min(temps):.2f}°C")
print()

# 4. 2D matrix (simulated with nested lists)
print("2D MATRIX OPERATIONS:")
matrix = [[1,2,3],[4,5,6],[7,8,9]]
print("  Matrix:")
for row in matrix:
    print(f"    {row}")

# Transpose
transposed = [[matrix[j][i] for j in range(len(matrix))] for i in range(len(matrix[0]))]
print("  Transposed:")
for row in transposed:
    print(f"    {row}")

# Row sums
row_sums = [sum(row) for row in matrix]
print(f"  Row sums: {row_sums}")
col_sums = [sum(matrix[r][c] for r in range(3)) for c in range(3)]
print(f"  Col sums: {col_sums}")`,
                explanation: `⚡ <strong>Vectorised Computing Concepts Mastered!</strong><br><br>

<strong>NumPy Key Features:</strong><br>
• Vectorised math: <code>arr * 2</code> all at once<br>
• Boolean masking: <code>arr[arr > 5]</code><br>
• Broadcasting: <code>arr * 9/5 + 32</code><br>
• Built-in stats: mean, std, min, max<br><br>

<strong>Raj's Workflow:</strong><br>
"array → numpy → pandas → insights!" 🔬`
            }
        },

        // ─── SECTION 4: CREATING NUMPY ARRAYS ────────────────────
        {
            id: "creating-numpy-arrays",
            title: "🏗️ Creating Arrays – All Methods",
            content: `
                <h3>🏗️ All Ways to Create Arrays</h3>

                <div class="visual-container">
                    <h4>🏗️ Array Creation Methods – Complete Visual</h4>
                    <svg viewBox="0 0 900 720" style="max-width:100%;height:auto;">
                        <rect width="900" height="720" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">Array Creation – All Essential Methods</text>

                        <!-- From data -->
                        <rect x="50" y="55" width="800" height="90" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="80" y="85" fill="#10b981" font-size="15" font-weight="bold">From existing data:</text>
                        <text x="80" y="112" fill="#e2e8f0" font-size="13" font-family="monospace">np.array([1,2,3])          → 1D array [1 2 3]</text>
                        <text x="80" y="134" fill="#e2e8f0" font-size="13" font-family="monospace">np.array([[1,2],[3,4]])    → 2D array (matrix)</text>

                        <!-- Zeros/Ones -->
                        <rect x="50" y="165" width="380" height="100" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="10"/>
                        <text x="240" y="195" text-anchor="middle" fill="#3b82f6" font-size="15" font-weight="bold">Zeros &amp; Ones</text>
                        <text x="70" y="222" fill="#e2e8f0" font-size="13" font-family="monospace">np.zeros((3,4))  # 3×4 of 0.0</text>
                        <text x="70" y="248" fill="#e2e8f0" font-size="13" font-family="monospace">np.ones((2,3))   # 2×3 of 1.0</text>

                        <!-- Full/Empty -->
                        <rect x="470" y="165" width="380" height="100" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="10"/>
                        <text x="660" y="195" text-anchor="middle" fill="#f59e0b" font-size="15" font-weight="bold">Full &amp; Empty</text>
                        <text x="490" y="222" fill="#e2e8f0" font-size="13" font-family="monospace">np.full((2,2), 7)  # 2×2 of 7</text>
                        <text x="490" y="248" fill="#e2e8f0" font-size="13" font-family="monospace">np.empty((3,))     # uninitialised</text>

                        <!-- arange -->
                        <rect x="50" y="285" width="380" height="100" fill="#1e293b" stroke="#ec4899" stroke-width="3" rx="10"/>
                        <text x="240" y="315" text-anchor="middle" fill="#ec4899" font-size="15" font-weight="bold">np.arange() — Like range()</text>
                        <text x="70" y="342" fill="#e2e8f0" font-size="13" font-family="monospace">np.arange(10)      # [0..9]</text>
                        <text x="70" y="368" fill="#e2e8f0" font-size="13" font-family="monospace">np.arange(0,1,0.1) # [0.0,0.1...]</text>

                        <!-- linspace -->
                        <rect x="470" y="285" width="380" height="100" fill="#1e293b" stroke="#8b5cf6" stroke-width="3" rx="10"/>
                        <text x="660" y="315" text-anchor="middle" fill="#8b5cf6" font-size="15" font-weight="bold">np.linspace() — Evenly Spaced</text>
                        <text x="490" y="342" fill="#e2e8f0" font-size="13" font-family="monospace">np.linspace(0,1,5) # 5 points</text>
                        <text x="490" y="368" fill="#8b5cf6" font-size="13" font-family="monospace">→ [0, 0.25, 0.5, 0.75, 1.0]</text>

                        <!-- Random -->
                        <rect x="50" y="405" width="800" height="100" fill="#1e293b" stroke="#06b6d4" stroke-width="3" rx="10"/>
                        <text x="450" y="435" text-anchor="middle" fill="#06b6d4" font-size="15" font-weight="bold">Random Arrays</text>
                        <text x="70" y="462" fill="#e2e8f0" font-size="13" font-family="monospace">np.random.rand(3,4)      # uniform [0,1)</text>
                        <text x="70" y="488" fill="#e2e8f0" font-size="13" font-family="monospace">np.random.randn(100)     # standard normal</text>
                        <text x="400" y="462" fill="#e2e8f0" font-size="13" font-family="monospace">np.random.randint(0,10,(3,3))   # random ints</text>
                        <text x="400" y="488" fill="#e2e8f0" font-size="13" font-family="monospace">np.random.seed(42)               # reproducible!</text>

                        <!-- dtype -->
                        <rect x="50" y="525" width="380" height="100" fill="#1e293b" stroke="#f97316" stroke-width="3" rx="10"/>
                        <text x="240" y="555" text-anchor="middle" fill="#f97316" font-size="15" font-weight="bold">Specifying dtype</text>
                        <text x="70" y="582" fill="#e2e8f0" font-size="13" font-family="monospace">np.array([1,2,3], dtype=float)</text>
                        <text x="70" y="608" fill="#e2e8f0" font-size="13" font-family="monospace">np.zeros((3,), dtype=np.int32)</text>

                        <!-- reshape -->
                        <rect x="470" y="525" width="380" height="100" fill="#1e293b" stroke="#14b8a6" stroke-width="3" rx="10"/>
                        <text x="660" y="555" text-anchor="middle" fill="#14b8a6" font-size="15" font-weight="bold">Reshape</text>
                        <text x="490" y="582" fill="#e2e8f0" font-size="13" font-family="monospace">a = np.arange(12)</text>
                        <text x="490" y="608" fill="#e2e8f0" font-size="13" font-family="monospace">a.reshape(3, 4)  # → 3 rows, 4 cols</text>

                        <!-- Identity -->
                        <rect x="50" y="643" width="800" height="60" fill="#1e293b" stroke="#818cf8" stroke-width="2" rx="8"/>
                        <text x="80" y="673" fill="#818cf8" font-size="14" font-weight="bold">np.eye(3)</text>
                        <text x="250" y="673" fill="#e2e8f0" font-size="13" font-family="monospace">3×3 identity matrix  |</text>
                        <text x="500" y="673" fill="#818cf8" font-size="14" font-weight="bold">np.diag([1,2,3])</text>
                        <text x="680" y="673" fill="#e2e8f0" font-size="13" font-family="monospace">diagonal matrix</text>
                    </svg>
                </div>
            `,
            interactiveExample: {
                code: `# CREATING ARRAYS – ALL METHODS (using array module)

from array import array
import math
import random

print("=" * 65)
print("🏗️  ARRAY CREATION – ALL METHODS")
print("=" * 65)
print()

# 1. From data
arr1 = array("i", [10, 20, 30, 40, 50])
arr2 = array("f", [1.1, 2.2, 3.3])
print("FROM DATA:")
print(f"  int array:   {arr1}")
print(f"  float array: {arr2}")
print()

# 2. Zeros and ones equivalents
n = 5
zeros  = array("f", [0.0] * n)
ones   = array("f", [1.0] * n)
filled = array("f", [7.0] * n)
print(f"ZEROS:  {zeros}")
print(f"ONES:   {ones}")
print(f"FILLED: {filled}")
print()

# 3. Range equivalent
range_arr  = array("i", range(10))
range_step = array("i", range(0, 20, 2))
print(f"RANGE(10):     {range_arr}")
print(f"RANGE(0,20,2): {range_step}")
print()

# 4. linspace equivalent (evenly spaced floats)
def linspace(start, stop, n):
    step = (stop - start) / (n - 1)
    return [round(start + i * step, 4) for i in range(n)]

space5  = linspace(0, 1, 5)
space10 = linspace(0, 100, 11)
print(f"linspace(0,1,5):    {space5}")
print(f"linspace(0,100,11): {space10}")
print()

# 5. Random arrays
random.seed(42)
rand_ints   = array("i", [random.randint(0, 100) for _ in range(8)])
rand_floats = array("f", [round(random.random(), 3) for _ in range(5)])
print(f"RANDOM INTS:   {rand_ints}")
print(f"RANDOM FLOATS: {rand_floats}")
print()

# 6. 2D Matrix operations (simulated)
def make_matrix(rows, cols, fill=0):
    return [[fill]*cols for _ in range(rows)]

grid = make_matrix(3, 4, fill=0)
identity = [[1 if i==j else 0 for j in range(3)] for i in range(3)]
print("3×4 ZERO MATRIX:")
for row in grid:
    print(f"  {row}")
print("3×3 IDENTITY:")
for row in identity:
    print(f"  {row}")`,
                explanation: `🏗️ <strong>Array Creation Mastered!</strong><br><br>

<strong>NumPy equivalents:</strong><br>
• <code>np.zeros(n)</code> — all zeros<br>
• <code>np.ones(n)</code> — all ones<br>
• <code>np.arange(n)</code> — range array<br>
• <code>np.linspace(a,b,n)</code> — evenly spaced<br>
• <code>np.random.rand(n)</code> — random<br>
• <code>np.eye(n)</code> — identity matrix<br><br>

<strong>Raj's Workflow:</strong><br>
"Always set np.random.seed() for reproducibility!" 🔬`
            }
        },

        // ─── SECTION 5: ARRAY OPERATIONS ─────────────────────────
        {
            id: "array-operations-slicing",
            title: "🔢 Array Operations, Slicing & Masking",
            content: `
                <h3>🔢 Array Operations, Slicing & Boolean Masking</h3>

                <div class="visual-container">
                    <h4>🔢 Key Array Operations at a Glance</h4>
                    <svg viewBox="0 0 900 640" style="max-width:100%;height:auto;">
                        <rect width="900" height="640" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">Array Operations – NumPy Reference</text>

                        <!-- Math ops -->
                        <rect x="50" y="55" width="800" height="130" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="450" y="83" text-anchor="middle" fill="#10b981" font-size="16" font-weight="bold">Vectorised Math – All Element-Wise</text>
                        <text x="70" y="112" fill="#e2e8f0" font-size="13" font-family="monospace">a = np.array([1, 2, 3, 4])    b = np.array([10, 20, 30, 40])</text>
                        <text x="70" y="138" fill="#10b981" font-size="13" font-family="monospace">a + b → [11,22,33,44]   a * 2 → [2,4,6,8]    a ** 2 → [1,4,9,16]</text>
                        <text x="70" y="162" fill="#10b981" font-size="13" font-family="monospace">a + b (elem)   a * b (elem)   a / b (elem)   np.sqrt(a) → [1,1.4,1.7,2]</text>

                        <!-- Stats -->
                        <rect x="50" y="205" width="380" height="160" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="10"/>
                        <text x="240" y="233" text-anchor="middle" fill="#3b82f6" font-size="15" font-weight="bold">Statistics Functions</text>
                        <text x="70" y="260" fill="#e2e8f0" font-size="13" font-family="monospace">np.mean(a)    # average</text>
                        <text x="70" y="282" fill="#e2e8f0" font-size="13" font-family="monospace">np.median(a)  # middle value</text>
                        <text x="70" y="304" fill="#e2e8f0" font-size="13" font-family="monospace">np.std(a)     # std deviation</text>
                        <text x="70" y="326" fill="#e2e8f0" font-size="13" font-family="monospace">np.min(a)  np.max(a)</text>
                        <text x="70" y="348" fill="#e2e8f0" font-size="13" font-family="monospace">np.sum(a)  np.cumsum(a)</text>

                        <!-- Slicing 2D -->
                        <rect x="470" y="205" width="380" height="160" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="10"/>
                        <text x="660" y="233" text-anchor="middle" fill="#f59e0b" font-size="15" font-weight="bold">2D Slicing</text>
                        <text x="490" y="260" fill="#e2e8f0" font-size="13" font-family="monospace">m = np.array([[...]])</text>
                        <text x="490" y="282" fill="#f59e0b" font-size="13" font-family="monospace">m[1, 2]    # row 1, col 2</text>
                        <text x="490" y="304" fill="#f59e0b" font-size="13" font-family="monospace">m[0, :]    # entire row 0</text>
                        <text x="490" y="326" fill="#f59e0b" font-size="13" font-family="monospace">m[:, 1]    # entire col 1</text>
                        <text x="490" y="348" fill="#f59e0b" font-size="13" font-family="monospace">m[0:2, 1:3] # sub-matrix</text>

                        <!-- Boolean masking -->
                        <rect x="50" y="385" width="800" height="120" fill="#1e293b" stroke="#ec4899" stroke-width="3" rx="10"/>
                        <text x="450" y="413" text-anchor="middle" fill="#ec4899" font-size="16" font-weight="bold">Boolean Masking – Filter Without a Loop!</text>
                        <text x="70" y="442" fill="#e2e8f0" font-size="13" font-family="monospace">temps = np.array([22.5, 23.1, 21.8, 24.0, 20.9])</text>
                        <text x="70" y="465" fill="#ec4899" font-size="13" font-family="monospace">mask = temps &gt; 22          # [True,True,False,True,False]</text>
                        <text x="70" y="488" fill="#ec4899" font-size="13" font-family="monospace">hot_days = temps[mask]     # [22.5, 23.1, 24.0]  — auto-filtered!</text>

                        <!-- Useful functions -->
                        <rect x="50" y="525" width="800" height="100" fill="#1e293b" stroke="#8b5cf6" stroke-width="3" rx="10"/>
                        <text x="450" y="553" text-anchor="middle" fill="#8b5cf6" font-size="16" font-weight="bold">Useful NumPy Functions</text>
                        <text x="70" y="582" fill="#e2e8f0" font-size="13" font-family="monospace">np.sort(a)     np.argsort(a)    np.unique(a)    np.clip(a, 0, 100)</text>
                        <text x="70" y="608" fill="#e2e8f0" font-size="13" font-family="monospace">np.concatenate  np.stack  np.split  np.where(cond, x, y)</text>
                    </svg>
                </div>
            `,
            interactiveExample: {
                code: `# ARRAY OPERATIONS – RAJ'S SENSOR DATA ANALYSIS

from array import array
import math
import random

print("=" * 65)
print("🔢 RAJ'S SENSOR ANALYSIS SYSTEM")
print("=" * 65)
print()

# Simulate 20 sensor readings
random.seed(42)
raw = [round(20 + random.gauss(0, 2), 2) for _ in range(20)]
temps = array("f", raw)

print(f"20 Sensor readings:")
print(f"  {[round(x,1) for x in temps]}")
print()

# Manual vectorised math
def vmap(arr, fn):
    return array(arr.typecode, [fn(x) for x in arr])

def vfilter(arr, pred):
    return [x for x in arr if pred(x)]

def stats(arr):
    n    = len(arr)
    mean = sum(arr) / n
    var  = sum((x - mean)**2 for x in arr) / n
    return {
        "count": n,
        "mean":  round(mean, 3),
        "std":   round(math.sqrt(var), 3),
        "min":   round(min(arr), 3),
        "max":   round(max(arr), 3),
    }

# Statistics
s = stats(temps)
print("STATISTICS:")
for k, v in s.items():
    print(f"  {k:<8}: {v}")
print()

# Boolean masking
THRESHOLD = 21.0
hot    = vfilter(temps, lambda t: t > THRESHOLD)
cold   = vfilter(temps, lambda t: t <= THRESHOLD)
print(f"BOOLEAN MASKING (threshold={THRESHOLD}°C):")
print(f"  Hot readings ({len(hot)}):  {[round(x,1) for x in hot]}")
print(f"  Cold readings ({len(cold)}): {[round(x,1) for x in cold]}")
print()

# Normalise to 0–1
mn, mx = min(temps), max(temps)
normed = array("f", [(x - mn) / (mx - mn) for x in temps])
print("NORMALISED [0-1]:")
print(f"  {[round(x,2) for x in normed]}")
print()

# Sliding window average (smoothing)
def moving_avg(arr, window=3):
    return [round(sum(arr[i:i+window]) / window, 2)
            for i in range(len(arr) - window + 1)]

smoothed = moving_avg(temps)
print(f"SMOOTHED (window=3):")
print(f"  {smoothed}")
print()

# Anomaly detection (Z-score)
mean = s["mean"]
std  = s["std"]
anomalies = [(i, round(x,2)) for i, x in enumerate(temps)
             if abs(x - mean) > 2 * std]
print(f"ANOMALIES (z-score > 2):")
if anomalies:
    for idx, val in anomalies:
        print(f"  Index {idx}: {val}°C")
else:
    print("  None detected!")`,
                explanation: `🔢 <strong>Array Operations Mastered!</strong><br><br>

<strong>Key Operations:</strong><br>
• Vectorised math: operate on all at once<br>
• Boolean masking: filter without loops<br>
• Statistics: mean, std, min, max<br>
• Normalisation: scale to [0,1]<br>
• Sliding window: smoothing data<br>
• Anomaly detection: Z-score<br><br>

<strong>Raj's Insight:</strong><br>
"These are the building blocks of ML!" 🔬`
            }
        },

    ], // end sections

    practiceExercises: [
        { id: "ex1", difficulty: "Easy", title: "Exercise 1: Create Typed Arrays",
          description: "Create arrays with different type codes",
          starterCode: `from array import array
# Create: int array of [1..5], float array of [1.1,2.2,3.3], byte array of [0,128,255]
`,
          solution: `from array import array
import sys

int_arr   = array("i", [1, 2, 3, 4, 5])
float_arr = array("f", [1.1, 2.2, 3.3, 4.4])
byte_arr  = array("B", [0, 128, 255])

print(f"int   ('i'): {int_arr}  typecode={int_arr.typecode}  itemsize={int_arr.itemsize}")
print(f"float ('f'): {float_arr}  typecode={float_arr.typecode}")
print(f"byte  ('B'): {byte_arr}  typecode={byte_arr.typecode}")

# Memory comparison
lst  = list(range(1000))
arr  = array("i", range(1000))
print(f"List  1000 ints: {sys.getsizeof(lst)} bytes")
print(f"Array 1000 ints: {sys.getsizeof(arr)} bytes")`,
          explanation: "Typed arrays created! Each type code has a fixed size — that's the memory saving! 🗂️" },

        { id: "ex2", difficulty: "Easy", title: "Exercise 2: Array Indexing & Slicing",
          description: "Access and slice array elements",
          starterCode: `from array import array
data = array("i", [10, 20, 30, 40, 50, 60, 70, 80])
# Access first, last, 3rd. Slice first 3, last 3, every other
`,
          solution: `from array import array
data = array("i", [10, 20, 30, 40, 50, 60, 70, 80])
print(f"Array: {data}")
print(f"First:       data[0]   = {data[0]}")
print(f"Last:        data[-1]  = {data[-1]}")
print(f"3rd:         data[2]   = {data[2]}")
print(f"First 3:     data[:3]  = {data[:3]}")
print(f"Last 3:      data[-3:] = {data[-3:]}")
print(f"Every other: data[::2] = {data[::2]}")
print(f"Reversed:    data[::-1]= {data[::-1]}")`,
          explanation: "Array slicing works exactly like list slicing! Same [start:stop:step] syntax! 🗂️" },

        { id: "ex3", difficulty: "Easy", title: "Exercise 3: Modify Arrays",
          description: "Use append, insert, remove, pop on arrays",
          starterCode: `from array import array
nums = array("i", [10, 20, 40, 50])
# Insert 30 at position 2, append 60, remove 10, pop last
`,
          solution: `from array import array
nums = array("i", [10, 20, 40, 50])
print(f"Start: {nums}")

nums.insert(2, 30)
print(f"insert(2,30): {nums}")

nums.append(60)
print(f"append(60):   {nums}")

nums.remove(10)
print(f"remove(10):   {nums}")

popped = nums.pop()
print(f"pop():        {nums}  (removed {popped})")

# Convert to list
as_list = nums.tolist()
print(f"tolist():     {as_list}  type={type(as_list)}")`,
          explanation: "Array modification mastered! Same methods as list: append, insert, remove, pop! 🗂️" },

        { id: "ex4", difficulty: "Easy", title: "Exercise 4: Type Safety",
          description: "See what happens when you mix types",
          starterCode: `from array import array
int_arr = array("i", [1, 2, 3])
# Try to append: 4 (int), 3.14 (float), "hello" (str)
`,
          solution: `from array import array
int_arr = array("i", [1, 2, 3])

# Correct type
int_arr.append(4)
print(f"append(4):    {int_arr}  ✅")

# Wrong type — float
try:
    int_arr.append(3.14)
except TypeError as e:
    print(f"append(3.14): TypeError! {e}")

# Wrong type — string
try:
    int_arr.append("hello")
except TypeError as e:
    print(f"append('hi'): TypeError! {e}")

# Float array is fine with floats
float_arr = array("f", [1.0, 2.0])
float_arr.append(3.14)
print(f"float append: {float_arr}  ✅")`,
          explanation: "Type safety enforced! array('i') only accepts ints — this is the memory efficiency trade-off! 🎯" },

        { id: "ex5", difficulty: "Easy", title: "Exercise 5: Memory Comparison",
          description: "Compare memory usage of list vs array",
          starterCode: `import sys
from array import array
# Compare memory for 1, 1000, and 100000 integers
`,
          solution: `import sys
from array import array

print(f"{'Size':<10} {'List':>12} {'Array':>12} {'Saved':>10}")
print("-" * 48)
for n in [1, 10, 100, 1000, 10000, 100000]:
    lst = list(range(n))
    arr = array("i", range(n))
    ls  = sys.getsizeof(lst)
    as_ = sys.getsizeof(arr)
    pct = (1 - as_/ls) * 100 if ls else 0
    print(f"{n:<10} {ls:>10}B  {as_:>10}B  {pct:>8.0f}%")`,
          explanation: "Arrays use ~4× less memory for integers! Critical for big data! 📊" },

        { id: "ex6", difficulty: "Easy", title: "Exercise 6: Array from String / Binary",
          description: "Convert arrays to/from bytes and lists",
          starterCode: `from array import array
# Create int array, convert to bytes and back, convert to list
data = array("i", [1, 2, 3, 4, 5])
`,
          solution: `from array import array
data = array("i", [1, 2, 3, 4, 5])
print(f"Original: {data}")

# To bytes
raw_bytes = data.tobytes()
print(f"tobytes(): {raw_bytes} ({len(raw_bytes)} bytes)")

# Back from bytes
restored = array("i")
restored.frombytes(raw_bytes)
print(f"frombytes(): {restored}")

# To list
as_list = data.tolist()
print(f"tolist(): {as_list}  type={type(as_list)}")

# From string of chars
char_arr = array("b", [72, 101, 108, 108, 111])  # ASCII "Hello"
print(f"ASCII bytes: {char_arr.tobytes()}")`,
          explanation: "Binary conversion — useful for file I/O and network protocols! 🔬" },

        { id: "ex7", difficulty: "Medium", title: "Exercise 7: Vectorised Operations",
          description: "Apply math to every element without explicit loops",
          starterCode: `from array import array
import math
temps_c = array("f", [0.0, 20.0, 37.0, 100.0, -10.0])
# Convert all to Fahrenheit: F = C*9/5 + 32
# Find all above-freezing temps
`,
          solution: `from array import array
import math

temps_c = array("f", [0.0, 20.0, 37.0, 100.0, -10.0])

# Vectorised conversion
temps_f = array("f", [c * 9/5 + 32 for c in temps_c])

# Boolean masking
above_freezing = [round(f, 1) for f in temps_f if f > 32.0]
celsius_above  = [round(c, 1) for c in temps_c if c > 0.0]

print(f"Celsius:   {[round(c,1) for c in temps_c]}")
print(f"Fahrenheit:{[round(f,1) for f in temps_f]}")
print(f"Above freezing (F): {above_freezing}")
print(f"Above freezing (C): {celsius_above}")

# Square roots
roots = array("f", [math.sqrt(abs(c)) for c in temps_c])
print(f"Sqrt(abs): {[round(r,2) for r in roots]}")`,
          explanation: "Vectorised operations on arrays — same pattern as NumPy! 🔢" },

        { id: "ex8", difficulty: "Medium", title: "Exercise 8: Statistics Functions",
          description: "Implement basic statistics on array data",
          starterCode: `from array import array
import math
sensor = array("f", [22.5, 23.1, 21.8, 24.0, 20.9, 22.7, 23.5, 21.2])
# Calculate: mean, median, std, variance, range
`,
          solution: `from array import array
import math

sensor = array("f", [22.5, 23.1, 21.8, 24.0, 20.9, 22.7, 23.5, 21.2])
n = len(sensor)

mean     = sum(sensor) / n
variance = sum((x - mean)**2 for x in sensor) / n
std      = math.sqrt(variance)
sorted_s = sorted(sensor)
median   = (sorted_s[n//2-1] + sorted_s[n//2]) / 2 if n % 2 == 0 else sorted_s[n//2]

print(f"Sensor data: {[round(x,1) for x in sensor]}")
print(f"Count:    {n}")
print(f"Mean:     {mean:.3f}°C")
print(f"Median:   {median:.3f}°C")
print(f"Std dev:  {std:.3f}°C")
print(f"Variance: {variance:.3f}")
print(f"Min:      {min(sensor):.1f}°C")
print(f"Max:      {max(sensor):.1f}°C")
print(f"Range:    {max(sensor)-min(sensor):.1f}°C")`,
          explanation: "Statistics from scratch — same as np.mean(), np.std() etc.! 📊" },

        { id: "ex9", difficulty: "Medium", title: "Exercise 9: 2D Matrix Operations",
          description: "Implement matrix math with nested lists",
          starterCode: `# Implement matrix addition, transpose, and row/col sums
A = [[1,2,3],[4,5,6],[7,8,9]]
B = [[9,8,7],[6,5,4],[3,2,1]]
`,
          solution: `A = [[1,2,3],[4,5,6],[7,8,9]]
B = [[9,8,7],[6,5,4],[3,2,1]]

def matrix_add(M1, M2):
    return [[M1[i][j]+M2[i][j] for j in range(len(M1[0]))] for i in range(len(M1))]

def transpose(M):
    return [[M[j][i] for j in range(len(M))] for i in range(len(M[0]))]

def row_sums(M):
    return [sum(row) for row in M]

def col_sums(M):
    return [sum(M[r][c] for r in range(len(M))) for c in range(len(M[0]))]

def print_matrix(name, M):
    print(f"  {name}:")
    for row in M:
        print(f"    {row}")

print_matrix("A", A)
print_matrix("B", B)
print_matrix("A + B", matrix_add(A, B))
print_matrix("A transposed", transpose(A))
print(f"  Row sums:  {row_sums(A)}")
print(f"  Col sums:  {col_sums(A)}")`,
          explanation: "Matrix operations from scratch — same logic as np.add(), .T, .sum(axis=)! 📐" },

        { id: "ex10", difficulty: "Medium", title: "Exercise 10: Sliding Window",
          description: "Implement a sliding window moving average",
          starterCode: `from array import array
data = array("f", [10, 12, 11, 15, 18, 20, 19, 17, 14, 13])
# Compute 3-point and 5-point moving averages
`,
          solution: `from array import array

data = array("f", [10, 12, 11, 15, 18, 20, 19, 17, 14, 13])

def moving_average(arr, w):
    return [round(sum(arr[i:i+w])/w, 2) for i in range(len(arr)-w+1)]

ma3 = moving_average(data, 3)
ma5 = moving_average(data, 5)

print(f"Raw data:       {list(data)}")
print(f"3-point MA:     {ma3}")
print(f"5-point MA:     {ma5}")
print()

# Visualise
print("CHART (▼=raw, –=3pt avg):")
for i, val in enumerate(data):
    bar = "█" * int(val / 2)
    ma  = f"(MA3={ma3[i-1]:.1f})" if 1 <= i <= len(ma3) else ""
    print(f"  [{i}] {val:.0f}  {bar}  {ma}")`,
          explanation: "Sliding window — a fundamental signal processing and data smoothing technique! 📈" },

        { id: "ex11", difficulty: "Medium", title: "Exercise 11: Anomaly Detection",
          description: "Find outliers using Z-score on array data",
          starterCode: `from array import array
import math
readings = array("f", [22.5,23.1,21.8,24.0,20.9,35.2,22.7,21.5,23.8,20.1])
# Find anomalies: values with |z-score| > 2
`,
          solution: `from array import array
import math

readings = array("f", [22.5,23.1,21.8,24.0,20.9,35.2,22.7,21.5,23.8,20.1])
n     = len(readings)
mean  = sum(readings) / n
std   = math.sqrt(sum((x-mean)**2 for x in readings) / n)

print(f"Readings: {[round(x,1) for x in readings]}")
print(f"Mean: {mean:.2f}  Std: {std:.2f}")
print()

THRESHOLD = 2.0
print(f"ANOMALY DETECTION (|z-score| > {THRESHOLD}):")
for i, x in enumerate(readings):
    z = (x - mean) / std
    flag = " ⚠️ ANOMALY!" if abs(z) > THRESHOLD else ""
    print(f"  [{i}] {x:.1f}°C  z={z:+.2f}{flag}")`,
          explanation: "Z-score anomaly detection — used in production monitoring systems! 🚨" },

        { id: "ex12", difficulty: "Medium", title: "Exercise 12: Binary File I/O",
          description: "Write and read arrays to/from binary files",
          starterCode: `from array import array
import os
# Write an array of floats to a binary file, read it back
`,
          solution: `from array import array
import os

# Create sensor data
data = array("f", [22.5, 23.1, 21.8, 24.0, 20.9, 22.7])
print(f"Original: {data}")

# Write to binary file
filename = "/tmp/sensor_data.bin"
with open(filename, "wb") as f:
    data.tofile(f)
print(f"Written {os.path.getsize(filename)} bytes to {filename}")
print(f"Expected: {len(data) * data.itemsize} bytes ({len(data)} floats × {data.itemsize} bytes)")

# Read back from binary file
restored = array("f")
with open(filename, "rb") as f:
    restored.fromfile(f, len(data))
print(f"Restored: {restored}")
print(f"Match: {list(data) == list(restored)}")

# Cleanup
os.remove(filename)`,
          explanation: "Binary I/O with arrays — compact storage for IoT sensor data! 💾" },

        { id: "ex13", difficulty: "Medium", title: "Exercise 13: Array Sorting & Searching",
          description: "Sort array data and implement binary search",
          starterCode: `from array import array
scores = array("i", [85, 42, 91, 67, 78, 55, 99, 34, 72, 88])
# Sort ascending and descending, implement binary search
`,
          solution: `from array import array

scores = array("i", [85, 42, 91, 67, 78, 55, 99, 34, 72, 88])
print(f"Original: {scores}")

# Sort
sorted_asc  = array("i", sorted(scores))
sorted_desc = array("i", sorted(scores, reverse=True))
print(f"Ascending:  {sorted_asc}")
print(f"Descending: {sorted_desc}")

# Rank (argsort equivalent)
indexed = sorted(enumerate(scores), key=lambda x: -x[1])
print("Rankings:")
for rank, (idx, score) in enumerate(indexed, 1):
    print(f"  #{rank}: index={idx}, score={score}")

# Binary search (on sorted array)
def binary_search(arr, target):
    lo, hi = 0, len(arr) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if arr[mid] == target:    return mid
        elif arr[mid] < target:   lo = mid + 1
        else:                     hi = mid - 1
    return -1

target = 78
idx = binary_search(sorted_asc, target)
print(f"Binary search for {target}: index {idx} in sorted array")`,
          explanation: "Sorting and binary search on arrays — O(log n) search after O(n log n) sort! 🔍" },

        { id: "ex14", difficulty: "Hard", title: "Exercise 14: Signal Processing Pipeline",
          description: "Build a complete signal processing pipeline",
          starterCode: `from array import array
import math, random
# Generate noisy signal, smooth it, detect peaks, normalise
`,
          solution: `from array import array
import math, random

random.seed(42)
n = 50

# Generate noisy sine wave
signal = array("f", [
    math.sin(2 * math.pi * i / 20) + random.gauss(0, 0.2)
    for i in range(n)
])

def smooth(arr, w=5):
    return array("f", [sum(arr[max(0,i-w//2):i+w//2+1]) /
                       min(i+w//2+1, len(arr)) - max(0,i-w//2)
                       for i in range(len(arr))])

def find_peaks(arr, threshold=0.5):
    peaks = []
    for i in range(1, len(arr)-1):
        if arr[i] > arr[i-1] and arr[i] > arr[i+1] and arr[i] > threshold:
            peaks.append((i, round(arr[i], 3)))
    return peaks

def normalise(arr):
    mn, mx = min(arr), max(arr)
    return array("f", [(x - mn) / (mx - mn) for x in arr])

smoothed  = smooth(signal)
peaks     = find_peaks(smoothed)
normed    = normalise(smoothed)

print(f"Signal length: {n}")
print(f"Raw mean: {sum(signal)/len(signal):.3f}  std: {math.sqrt(sum((x-sum(signal)/n)**2 for x in signal)/n):.3f}")
print(f"Peaks detected: {peaks}")
print(f"Normalised range: [{min(normed):.2f}, {max(normed):.2f}]")

print()
print("SIGNAL VISUALISATION (first 20 points):")
for i in range(20):
    val = smoothed[i]
    bar_pos = int((val + 1.5) * 15)
    line = [" "] * 45
    if 0 <= bar_pos < 45:
        line[bar_pos] = "█"
    marker = " ← PEAK" if any(p[0]==i for p in peaks) else ""
    print(f"  [{i:2}] {''.join(line)}{marker}")`,
          explanation: "Full signal processing pipeline — smooth, detect peaks, normalise! Real DSP! 📡" },

        { id: "ex15", difficulty: "Hard", title: "Exercise 15: Matrix Multiplication",
          description: "Implement full matrix multiplication from scratch",
          starterCode: `# Implement matrix multiplication A × B
# Verify: (AB)[i][j] = sum(A[i][k] * B[k][j] for k)
A = [[1,2,3],[4,5,6]]      # 2×3
B = [[7,8],[9,10],[11,12]] # 3×2
# Result should be 2×2
`,
          solution: `def matmul(A, B):
    rows_A, cols_A = len(A), len(A[0])
    rows_B, cols_B = len(B), len(B[0])
    assert cols_A == rows_B, f"Incompatible: ({rows_A}×{cols_A}) × ({rows_B}×{cols_B})"
    
    result = [[0] * cols_B for _ in range(rows_A)]
    for i in range(rows_A):
        for j in range(cols_B):
            for k in range(cols_A):
                result[i][j] += A[i][k] * B[k][j]
    return result

def print_matrix(name, M, indent=2):
    print(f"  {name} ({len(M)}×{len(M[0])}):")
    for row in M:
        print(" " * (indent+2) + str(row))

A = [[1,2,3],[4,5,6]]
B = [[7,8],[9,10],[11,12]]

C = matmul(A, B)
print_matrix("A", A)
print_matrix("B", B)
print_matrix("A × B", C)

# Verify: A[0] dot B_col0 = 1*7+2*9+3*11 = 7+18+33 = 58
print(f"  Verify C[0][0]: 1×7+2×9+3×11 = {1*7+2*9+3*11} ({'✅' if C[0][0]==58 else '❌'})")

# Square matrix multiplication
I = [[1,0,0],[0,1,0],[0,0,1]]
M = [[1,2,3],[4,5,6],[7,8,9]]
print_matrix("M × I (identity)", matmul(M, I))`,
          explanation: "Matrix multiplication — the core operation of neural networks and linear algebra! 🧮" },

        { id: "ex16", difficulty: "Hard", title: "Exercise 16: K-Means Clustering",
          description: "Implement simple 1D K-Means clustering on array data",
          starterCode: `from array import array
import random
# Cluster temperature readings into k groups
temps = array("f", [22.1,21.8,35.2,36.0,22.5,34.8,21.3,35.5,22.9,36.2])
`,
          solution: `from array import array
import random

temps = array("f", [22.1,21.8,35.2,36.0,22.5,34.8,21.3,35.5,22.9,36.2])
k = 2
random.seed(42)

# K-Means 1D
centroids = list(random.sample(list(temps), k))
print(f"Initial centroids: {[round(c,2) for c in centroids]}")

for iteration in range(10):
    clusters = [[] for _ in range(k)]
    for x in temps:
        closest = min(range(k), key=lambda i: abs(x - centroids[i]))
        clusters[closest].append(x)
    
    new_centroids = [sum(c)/len(c) if c else centroids[i] for i, c in enumerate(clusters)]
    
    if [round(c,4) for c in new_centroids] == [round(c,4) for c in centroids]:
        print(f"Converged at iteration {iteration+1}")
        break
    centroids = new_centroids

print()
for i, cluster in enumerate(clusters):
    print(f"Cluster {i+1} (centroid={centroids[i]:.2f}):")
    for val in sorted(cluster):
        print(f"  {val:.1f}°C")

labels = {x: min(range(k), key=lambda i: abs(x-centroids[i])) for x in temps}
print()
print("Classified readings:")
for x in temps:
    print(f"  {x:.1f}°C → Cluster {labels[x]+1}")`,
          explanation: "K-Means from scratch! This is the foundation of unsupervised ML! 🤖" },

        { id: "ex17", difficulty: "Hard", title: "Exercise 17: Time Series Analysis",
          description: "Analyse a time series of IoT sensor data",
          starterCode: `from array import array
import math
# Build: trend detection, seasonal decomposition, forecasting
`,
          solution: `from array import array
import math, random

random.seed(42)
n = 48  # 48 hours

# Generate synthetic time series: trend + seasonal + noise
data = array("f", [
    20 + 0.1 * i + 3 * math.sin(2 * math.pi * i / 24) + random.gauss(0, 0.5)
    for i in range(n)
])

# Linear trend (least squares)
def linear_trend(arr):
    n = len(arr)
    xs = list(range(n))
    sx = sum(xs); sy = sum(arr)
    sxy = sum(xs[i]*arr[i] for i in range(n))
    sx2 = sum(x**2 for x in xs)
    slope = (n*sxy - sx*sy) / (n*sx2 - sx**2)
    intercept = (sy - slope*sx) / n
    return slope, intercept

slope, intercept = linear_trend(data)
trend = array("f", [intercept + slope*i for i in range(n)])

# Detrended (remove trend)
detrended = array("f", [data[i] - trend[i] for i in range(n)])

# 24-hour seasonality
period = 24
seasonal = array("f", [
    sum(detrended[i] for i in range(j, n, period)) / (n // period)
    for j in range(period)
])

# Forecast next 6 hours
forecasts = [intercept + slope*(n+h) + seasonal[(n+h) % period] for h in range(6)]

print(f"Trend: slope={slope:.3f}°C/hr, intercept={intercept:.2f}°C")
print(f"Seasonal range: [{min(seasonal):.2f}, {max(seasonal):.2f}]°C")
print()
print("FORECAST (next 6 hours):")
for h, pred in enumerate(forecasts, 1):
    print(f"  Hour +{h}: {pred:.2f}°C")`,
          explanation: "Time series decomposition + forecasting — real data science workflow! 📈" },

        { id: "ex18", difficulty: "Hard", title: "Exercise 18: Histogram & Frequency Analysis",
          description: "Build a histogram from raw array data",
          starterCode: `from array import array
import math, random
random.seed(0)
data = array("f", [random.gauss(50, 15) for _ in range(200)])
# Build histogram with 10 bins, display as ASCII bar chart
`,
          solution: `from array import array
import math, random

random.seed(0)
data = array("f", [random.gauss(50, 15) for _ in range(200)])

# Histogram
bins   = 10
mn, mx = min(data), max(data)
width  = (mx - mn) / bins
counts = [0] * bins

for x in data:
    b = min(int((x - mn) / width), bins - 1)
    counts[b] += 1

# Stats
mean = sum(data) / len(data)
var  = sum((x - mean)**2 for x in data) / len(data)
std  = math.sqrt(var)

print(f"n={len(data)}  mean={mean:.1f}  std={std:.1f}  min={min(data):.1f}  max={max(data):.1f}")
print()
print("HISTOGRAM:")
max_count = max(counts)
for i, count in enumerate(counts):
    lo   = mn + i * width
    hi   = lo + width
    bar  = "█" * int(count / max_count * 40)
    pct  = count / len(data) * 100
    print(f"  {lo:5.1f}–{hi:5.1f}: {bar:<40} {count:3} ({pct:.1f}%)")`,
          explanation: "Histogram from scratch — same as np.histogram() + matplotlib! 📊" },

        { id: "ex19", difficulty: "Hard", title: "Exercise 19: Circular Buffer",
          description: "Implement a ring buffer using array module",
          starterCode: `from array import array
# Implement a fixed-size circular buffer (ring buffer)
# for streaming sensor data — O(1) append, always keeps last n readings
`,
          solution: `from array import array

class CircularBuffer:
    def __init__(self, size, typecode="f"):
        self.size   = size
        self.buffer = array(typecode, [0.0] * size)
        self.head   = 0
        self.count  = 0
    
    def append(self, value):
        self.buffer[self.head] = value
        self.head  = (self.head + 1) % self.size
        self.count = min(self.count + 1, self.size)
    
    def to_list(self):
        if self.count < self.size:
            return list(self.buffer[:self.count])
        start = self.head
        return [self.buffer[(start + i) % self.size] for i in range(self.size)]
    
    def stats(self):
        data = self.to_list()
        n    = len(data)
        mean = sum(data) / n
        return {"mean": round(mean, 2), "min": round(min(data),2), "max": round(max(data),2), "n": n}
    
    def __repr__(self):
        return f"CircularBuffer(size={self.size}, data={[round(x,1) for x in self.to_list()]})"

buf = CircularBuffer(5)
readings = [22.1, 23.4, 21.8, 24.2, 22.9, 25.1, 21.5, 23.8]

print("STREAMING SENSOR DATA:")
for i, r in enumerate(readings):
    buf.append(r)
    print(f"  After reading [{i}] = {r}: {buf.to_list()}  stats={buf.stats()}")`,
          explanation: "Ring buffer with array module — O(1) operations for streaming data! 🔄" },

        { id: "ex20", difficulty: "Hard", title: "Exercise 20: Raj's Complete IoT Analytics Platform",
          description: "Build a complete IoT sensor analytics system using all array concepts!",
          starterCode: `# Build Raj's complete IoT platform with:
# - Multi-sensor data ingestion (typed arrays)
# - Statistical analysis and anomaly detection
# - Moving average smoothing
# - Trend detection and forecasting
`,
          solution: `from array import array
import math, random

random.seed(42)

class IoTAnalyticsPlatform:
    def __init__(self):
        self.sensors = {}
    
    def add_sensor(self, sensor_id, readings, typecode="f"):
        self.sensors[sensor_id] = array(typecode, readings)
    
    def stats(self, sensor_id):
        data = self.sensors[sensor_id]
        n    = len(data)
        mean = sum(data) / n
        var  = sum((x - mean)**2 for x in data) / n
        return {"n":n,"mean":round(mean,2),"std":round(math.sqrt(var),2),
                "min":round(min(data),2),"max":round(max(data),2)}
    
    def anomalies(self, sensor_id, z_threshold=2.0):
        data  = self.sensors[sensor_id]
        s     = self.stats(sensor_id)
        std   = s["std"] or 0.001
        return [(i, round(x,2)) for i, x in enumerate(data)
                if abs(x - s["mean"]) / std > z_threshold]
    
    def smooth(self, sensor_id, window=3):
        data = self.sensors[sensor_id]
        return array("f", [
            round(sum(data[max(0,i-window//2):i+window//2+1]) /
                  len(data[max(0,i-window//2):i+window//2+1]), 2)
            for i in range(len(data))
        ])
    
    def trend(self, sensor_id):
        data = self.sensors[sensor_id]
        n    = len(data)
        xs   = list(range(n)); sy = sum(data)
        sx   = sum(xs); sxy = sum(xs[i]*data[i] for i in range(n))
        sx2  = sum(x**2 for x in xs)
        slope = (n*sxy - sx*sy) / (n*sx2 - sx**2)
        return round(slope, 4)
    
    def forecast(self, sensor_id, steps=5):
        data = self.sensors[sensor_id]
        n    = len(data); slope = self.trend(sensor_id)
        s    = self.stats(sensor_id)
        last = data[-1]
        return [round(last + slope*i, 2) for i in range(1, steps+1)]
    
    def report(self, sensor_id):
        print(f"SENSOR: {sensor_id}")
        s = self.stats(sensor_id)
        for k, v in s.items():
            print(f"  {k}: {v}")
        anomalies = self.anomalies(sensor_id)
        print(f"  anomalies: {anomalies if anomalies else 'none'}")
        slope = self.trend(sensor_id)
        direction = "↑ rising" if slope > 0.05 else "↓ falling" if slope < -0.05 else "→ stable"
        print(f"  trend: {slope}/reading ({direction})")
        print(f"  forecast (+5): {self.forecast(sensor_id)}")

platform = IoTAnalyticsPlatform()

# Add multiple sensors
platform.add_sensor("TEMP_01",
    [22.5+random.gauss(0,1) for _ in range(30)])
platform.add_sensor("TEMP_02",
    [20 + 0.2*i + random.gauss(0,0.5) for i in range(30)])  # rising trend

# Inject an anomaly
data = list(platform.sensors["TEMP_01"])
data[15] = 38.5  # spike!
platform.sensors["TEMP_01"] = array("f", data)

for sid in platform.sensors:
    print("=" * 50)
    platform.report(sid)
    print()`,
          explanation: `🎉 <strong>COMPLETE IoT ANALYTICS PLATFORM!</strong><br><br>

All array concepts used:<br>
• Typed arrays for sensor ingestion<br>
• Statistics: mean, std, min, max<br>
• Z-score anomaly detection<br>
• Moving average smoothing<br>
• Linear trend detection<br>
• Forecasting<br><br>

<strong>Raj's platform is live! 🔬🏆</strong>` }
    ],

    summary: `
        <h3>🎉 Arrays Mastered!</h3>
        <div class="info-box">
            <div class="box-icon">🏆</div>
            <div class="box-content">
                <h4 style="font-size:20px;">Everything You Learned!</h4>
                <ul style="font-size:15px;line-height:1.8;margin-left:20px;margin-top:8px;">
                    <li>✅ List vs array vs NumPy — when to use each</li>
                    <li>✅ array module: type codes (b,B,h,i,l,f,d), all methods</li>
                    <li>✅ Memory efficiency: arrays use 4× less memory than lists</li>
                    <li>✅ NumPy concepts: shape, ndim, dtype, vectorised ops</li>
                    <li>✅ Array creation: zeros, ones, arange, linspace, random</li>
                    <li>✅ Operations: slicing, boolean masking, statistics, normalisation</li>
                    <li>✅ Advanced: signal processing, K-means, time series, ring buffers</li>
                    <li>✅ 20 exercises from basics to complete IoT analytics platform!</li>
                </ul>
                <p style="font-size:17px;margin-top:14px;font-weight:bold;color:var(--success);">
                    Raj says: "arrays are the gateway to data science!" 🔬
                </p>
            </div>
        </div>
    `
};

console.log("✅ ULTIMATE Arrays module loaded — Raj's IoT Lab is analysing!");