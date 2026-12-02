/* ==========================================================================
   BIT 2323 — Application Programming II (2019) — model answer guide
   Reconstructed from the paper's described topic scope. See DISCLAIMER in
   bit2323.html. Blocks: {type:'p'|'list'|'code'|'note'|'key'}
   ========================================================================== */

var BIT_PAPER = {
  meta: {
    code: "BIT 2323",
    title: "Application Programming II",
    session: "Year III · Semester II · 2019",
    programme: "Bachelor of Science in Information Technology",
    duration: "3 Hours",
    instructions: [
      "Answer ONE compulsory question and ANY TWO of the other questions.",
      "All questions carry equal weighting within their section.",
      "Where a question asks for code, C# is the expected language.",
      "Marks are shown in brackets; they indicate the depth expected.",
    ],
  },
  sections: [
    /* ================================================================== */
    {
      id: "A",
      title: "Section A — Compulsory",
      intro: "Attempt ALL parts of Question 1.",
      questions: [
        {
          n: "Question 1",
          title: "Fundamentals of C# and the .NET Framework",
          marks: 30,
          parts: [
            {
              label: "(a)",
              marks: 6,
              prompt:
                "Describe the .NET Framework and outline its major components.",
              answer: [
                {
                  type: "p",
                  text: "The .NET Framework is Microsoft's software development platform that provides a runtime environment, a large class library and language interoperability for building and running applications on Windows (and, via .NET Core / .NET 5+, cross-platform).",
                },
                {
                  type: "list",
                  items: [
                    "Common Language Runtime (CLR) — executes programs, provides memory management (garbage collection), type safety, exception handling and just-in-time compilation.",
                    "Framework Class Library (FCL) / Base Class Library (BCL) — a large reusable library of types (System.*, collections, I/O, UI, networking).",
                    "Common Type System (CTS) — defines how types are declared, used and managed so all .NET languages share one type model.",
                    "Common Language Specification (CLS) — the subset of the CTS that all .NET languages agree to support, enabling cross-language use.",
                    "Assemblies — the deployment unit (.exe/.dll) containing IL, metadata and a manifest.",
                    "Microsoft Intermediate Language (MSIL/CIL) — the language-neutral instruction set all .NET compilers target.",
                  ],
                },
              ],
            },
            {
              label: "(b)",
              marks: 5,
              prompt:
                "Differentiate between the Common Type System (CTS) and the Common Language Specification (CLS).",
              answer: [
                {
                  type: "list",
                  items: [
                    "CTS defines all data types and operations that the runtime supports; every .NET language maps its own types onto the CTS (e.g. C# int and VB Integer both become System.Int32).",
                    "CLS is a smaller subset of the CTS — a set of rules that compilers and library authors follow so that components can be consumed from any other .NET language.",
                    "CTS is about type definition and cross-language compatibility of types; CLS is about a common, portable programming interface across languages.",
                    "Code that follows CLS rules is called CLS-compliant, e.g. using UInt32 only inside the assembly and exposing Int32 in public members.",
                  ],
                },
              ],
            },
            {
              label: "(c)",
              marks: 5,
              prompt: "Explain the difference between managed and unmanaged code.",
              answer: [
                {
                  type: "list",
                  items: [
                    "Managed code runs under the control of the CLR. It is compiled to IL, benefits from garbage collection, type safety, and JIT compilation. Example: any C# or VB.NET code.",
                    "Unmanaged code executes outside the CLR. It is compiled directly to native machine code and must manage its own memory. Examples: C/C++ libraries, Windows API functions, COM components.",
                    "Managed and unmanaged code interoperate through mechanisms such as P/Invoke and COM interop.",
                  ],
                },
              ],
            },
            {
              label: "(d)",
              marks: 5,
              prompt:
                "Describe the compilation and execution process of a C# program in .NET.",
              answer: [
                {
                  type: "list",
                  items: [
                    "The C# compiler (csc) compiles source file(s) (.cs) into Microsoft Intermediate Language (MSIL) plus metadata and a manifest.",
                    "These are packaged into an assembly (.dll or .exe).",
                    "At run time the CLR loads the assembly, verifies the IL and type safety.",
                    "The JIT (Just-In-Time) compiler translates the IL into native machine code for the current CPU the first time each method is called.",
                    "The native code executes; managed memory is reclaimed later by the garbage collector.",
                  ],
                },
                {
                  type: "code",
                  text: `// Source (.cs) --> IL (assembly) --> JIT --> native code
class Hello
{
    static void Main() => System.Console.WriteLine("Hello, .NET");
}`,
                },
              ],
            },
            {
              label: "(e)",
              marks: 5,
              prompt:
                "What is garbage collection and why is it important in .NET?",
              answer: [
                {
                  type: "p",
                  text: "Garbage collection (GC) is the automatic reclamation of heap memory occupied by objects that are no longer reachable by the program. It removes the need for manual free/delete calls, preventing memory leaks, dangling references and use-after-free bugs. It improves productivity and safety but is non-deterministic, so unmanaged resources still need explicit cleanup.",
                },
              ],
            },
            {
              label: "(f)",
              marks: 4,
              prompt: "State FOUR features of C# that make it suitable for application programming.",
              answer: [
                {
                  type: "list",
                  items: [
                    "Object-oriented — supports encapsulation, inheritance, polymorphism and abstraction.",
                    "Type-safe and memory-safe, with automatic garbage collection.",
                    "Component-oriented with rich built-in libraries and language constructs such as properties, events and attributes.",
                    "Cross-language interoperability through the CLR/CTS, plus support for LINQ, async programming and modern syntax.",
                  ],
                },
              ],
            },
          ],
          guide: [
            "Naming the CLR and the class library earns the first marks in (a).",
            "A clear contrast in (b) (one type model vs a portable subset) is required — mere definitions without contrast lose marks.",
            "In (d), the sequence source -> IL -> assembly -> JIT -> native must be present.",
            "Award full marks in (f) only for four distinct, explained features.",
          ],
        },
      ],
    },

    /* ================================================================== */
    {
      id: "B",
      title: "Section B — Answer ANY TWO",
      intro:
        "Choose TWO questions from the following. Each question is worth 20 marks.",
      questions: [
        /* ---------------------------- Arrays ---------------------------- */
        {
          n: "Question 2",
          title: "Arrays and Sorting Algorithms",
          marks: 20,
          parts: [
            {
              label: "(a)",
              marks: 6,
              prompt:
                "Write C# statements to declare and initialise a one-dimensional array of five integers, then compute and display their sum and average.",
              answer: [
                {
                  type: "code",
                  text: `int[] numbers = { 12, 7, 25, 4, 16 };   // declaration + initialisation

int sum = 0;
foreach (int n in numbers)
{
    sum += n;
}

double average = (double)sum / numbers.Length;  // cast to avoid integer division

Console.WriteLine("Sum     = " + sum);        // 64
Console.WriteLine("Average = " + average);    // 12.8`,
                },
                {
                  type: "note",
                  text: "Casting sum to double is essential: sum / numbers.Length would otherwise be integer division and truncate the average.",
                },
              ],
            },
            {
              label: "(b)",
              marks: 8,
              prompt:
                "Write a C# method that sorts an array of integers using the bubble sort algorithm. Show the state of the array {5, 1, 4, 2, 8} after each pass.",
              answer: [
                {
                  type: "code",
                  text: `static void BubbleSort(int[] a)
{
    for (int i = 0; i < a.Length - 1; i++)
    {
        bool swapped = false;
        for (int j = 0; j < a.Length - 1 - i; j++)
        {
            if (a[j] > a[j + 1])
            {
                int temp = a[j];
                a[j] = a[j + 1];
                a[j + 1] = temp;
                swapped = true;
            }
        }
        if (!swapped) break;   // optimisation: array already sorted
    }
}`,
                },
                {
                  type: "p",
                  text: "Trace on {5, 1, 4, 2, 8}:",
                },
                {
                  type: "key",
                  text: `Start          : 5  1  4  2  8
After pass 1   : 1  4  2  5  8   (8 bubbles to the end)
After pass 2   : 1  2  4  5  8   (5 settles)
After pass 3   : 1  2  4  5  8   (no swaps -> can stop early)
Final (sorted) : 1  2  4  5  8`,
                },
              ],
            },
            {
              label: "(c)",
              marks: 6,
              prompt:
                "Compare bubble sort with another sorting algorithm in terms of time complexity, and state TWO situations in application programming where sorting is useful.",
              answer: [
                {
                  type: "list",
                  items: [
                    "Bubble sort: worst/average O(n^2), best O(n) when already sorted (with the swap flag); simple but inefficient on large data.",
                    "Quick sort: average O(n log n), worst O(n^2); faster in practice but not stable and can degrade on poor pivots.",
                    "Merge sort: O(n log n) in all cases and stable, but requires extra memory; often used for large or external data sets.",
                  ],
                },
                {
                  type: "list",
                  items: [
                    "Ordering records for display, e.g. sorting students by score or products by price.",
                    "Improving search performance — binary search requires sorted data; also used in reporting, ranking and de-duplication.",
                  ],
                },
              ],
            },
          ],
          guide: [
            "(a) marks: correct declaration, iteration/sum, and the double cast for the average.",
            "(b) marks: loop bounds correct (out of bonuses), swap logic correct, and a correct pass-by-pass trace.",
            "(c) marks: any valid second algorithm with correct complexity; two sensible application contexts.",
          ],
        },

        /* ------------------------------ OOP ----------------------------- */
        {
          n: "Question 3",
          title: "Object-Oriented Programming in C#",
          marks: 20,
          parts: [
            {
              label: "(a)",
              marks: 6,
              prompt:
                "Explain encapsulation, inheritance and polymorphism, giving a short C# illustration of each (or one hierarchy that shows all three).",
              answer: [
                {
                  type: "code",
                  text: `// Encapsulation: private state behind public members
public class BankAccount
{
    private double _balance;                 // hidden
    public double Balance => _balance;       // read-only access
    public void Deposit(double amt) => _balance += amt;
}

// Inheritance: SavingsAccount IS-A BankAccount
public class SavingsAccount : BankAccount
{
    public double InterestRate { get; set; }
}

// Polymorphism: one call, many behaviours
public abstract class Shape { public abstract double Area(); }
public class Circle : Shape
{
    public double R { get; set; }
    public override double Area() => Math.PI * R * R;
}
public class Square : Shape
{
    public double Side { get; set; }
    public override double Area() => Side * Side;
}`,
                },
                {
                  type: "list",
                  items: [
                    "Encapsulation — bundling data with the methods that act on it and restricting direct access (private fields, public members).",
                    "Inheritance — deriving a new class from an existing one to reuse and extend behaviour (SavingsAccount inherits BankAccount).",
                    "Polymorphism — allowing a single interface to represent different types; an abstract Shape reference calls the correct Area() at run time.",
                  ],
                },
              ],
            },
            {
              label: "(b)",
              marks: 8,
              prompt:
                "Differentiate between an abstract class and an interface in C#, and give a code example of each.",
              answer: [
                {
                  type: "list",
                  items: [
                    "An abstract class can contain both implemented and abstract members, fields and constructors; a class may inherit only one.",
                    "An interface declares a contract of members; a class may implement many interfaces, giving a form of multiple inheritance of type.",
                    "Use an abstract class when related types share state and partial implementation; use an interface to share a capability across unrelated types.",
                  ],
                },
                {
                  type: "code",
                  text: `abstract class Vehicle
{
    public int Wheels { get; set; }          // shared state
    public abstract void Move();             // must be implemented
}

interface IRefuelable
{
    void Refuel(double litres);              // pure contract
}

class Car : Vehicle, IRefuelable
{
    public override void Move() => Console.WriteLine("Drive");
    public void Refuel(double litres) => Console.WriteLine("Filled " + litres + "L");
}`,
                },
              ],
            },
            {
              label: "(c)",
              marks: 6,
              prompt:
                "Write a C# class Student with encapsulated fields for Name and Marks, a constructor, and a property that exposes a computed grade.",
              answer: [
                {
                  type: "code",
                  text: `public class Student
{
    private string _name;
    private int _marks;

    public Student(string name, int marks)
    {
        _name = name;
        Marks = marks;               // use the property to validate
    }

    public string Name
    {
        get => _name;
        set => _name = value;
    }

    public int Marks
    {
        get => _marks;
        set
        {
            if (value < 0 || value > 100)
                throw new ArgumentOutOfRangeException(nameof(value));
            _marks = value;
        }
    }

    public string Grade =>            // computed, read-only property
        Marks >= 70 ? "A" : Marks >= 60 ? "B" :
        Marks >= 50 ? "C" : Marks >= 40 ? "D" : "E";
}`,
                },
              ],
            },
          ],
          guide: [
            "(a) marks for a correct, concise definition of each pillar plus working code.",
            "(b) marks require the single-inheritance vs multiple-interface contrast and a valid example of each.",
            "(c) marks for encapsulation (private fields), a constructor, and a computed Grade property with sensible thresholds.",
          ],
        },

        /* ------------------------- Garbage collection ------------------- */
        {
          n: "Question 4",
          title: "Garbage Collection and Memory Management",
          marks: 20,
          parts: [
            {
              label: "(a)",
              marks: 7,
              prompt:
                "Explain how the .NET garbage collector manages memory. Include the concept of generations.",
              answer: [
                {
                  type: "p",
                  text: "The GC periodically identifies objects on the managed heap that are no longer reachable from application roots (static fields, local variables, CPU registers) and reclaims their memory. It compacts the heap to reduce fragmentation.",
                },
                {
                  type: "list",
                  items: [
                    "Generation 0 — newly created, short-lived objects; collected most frequently and cheapest to collect.",
                    "Generation 1 — a buffer between short-lived and long-lived objects; objects that survive Gen 0 are promoted here.",
                    "Generation 2 — long-lived objects (e.g. application-level caches); collected rarely and most expensive.",
                    "Large Object Heap (LOH) — objects of 85,000 bytes or more are allocated separately.",
                    "Finalisation — objects with finalizers are queued for cleanup; the finalizer thread runs them before memory is truly freed.",
                  ],
                },
              ],
            },
            {
              label: "(b)",
              marks: 7,
              prompt:
                "Managed memory is reclaimed automatically, but unmanaged resources are not. Explain how the dispose pattern (IDisposable, using) handles this.",
              answer: [
                {
                  type: "p",
                  text: "Types that hold unmanaged resources (file handles, sockets, database connections) implement IDisposable to release them deterministically. The using statement or using declaration guarantees Dispose() is called when the scope ends, even if an exception occurs. A finalizer may be added as a safety net, but it runs non-deterministically and costs GC performance.",
                },
                {
                  type: "code",
                  text: `public class FileLogger : IDisposable
{
    private readonly System.IO.StreamWriter _writer =
        new System.IO.StreamWriter("log.txt");

    public void Write(string message) => _writer.WriteLine(message);

    public void Dispose() => _writer.Dispose();
}

// Deterministic cleanup:
using (var logger = new FileLogger())
{
    logger.Write("Started");
}   // Dispose() called here automatically`,
                },
              ],
            },
            {
              label: "(c)",
              marks: 6,
              prompt:
                "Explain boxing and unboxing and describe their effect on memory and performance.",
              answer: [
                {
                  type: "list",
                  items: [
                    "Boxing converts a value type into an object on the heap — this allocates memory and adds GC pressure.",
                    "Unboxing extracts the value back out with an explicit cast; a failed cast throws InvalidCastException.",
                    "Boxing in tight loops is a common performance problem; use generic collections such as List<int> instead of non-generic ones like ArrayList to avoid it.",
                  ],
                },
                {
                  type: "code",
                  text: `int n = 42;
object o = n;        // boxing   — heap allocation
int m = (int)o;      // unboxing — explicit cast

// Prefer generics — no boxing:
var list = new List<int>();
list.Add(n);`,
                },
              ],
            },
          ],
          guide: [
            "(a) marks for reachability, the three generations and (ideally) the LOH.",
            "(b) marks require IDisposable, the using statement, and the reason finalizers are a fallback only.",
            "(c) marks for a correct definition of both terms, the explicit cast, and the performance implication.",
          ],
        },

        /* ------------------------------- GUI ---------------------------- */
        {
          n: "Question 5",
          title: "Graphical User Interface Design in .NET",
          marks: 20,
          parts: [
            {
              label: "(a)",
              marks: 6,
              prompt:
                "Describe the event-driven programming model used by Windows Forms, and name FOUR common controls with one property each.",
              answer: [
                {
                  type: "p",
                  text: "A Windows Forms application is event-driven: it starts a message loop that waits for user or system events (clicks, key presses, timers). When an event occurs, the framework raises it and the registered event-handler method runs. The programmer writes the handlers; the runtime controls the loop.",
                },
                {
                  type: "list",
                  items: [
                    "Form — the window/container; property: Text (title bar caption).",
                    "Label — displays read-only text; property: Text.",
                    "TextBox — accepts keyboard input; property: Text.",
                    "Button — raises a Click event; property: Enabled.",
                    "ListBox — shows a list of selectable items; property: Items.",
                    "ComboBox — drop-down selection; property: SelectedIndex.",
                  ],
                },
              ],
            },
            {
              label: "(b)",
              marks: 8,
              prompt:
                "Write a C# Windows Forms program with two TextBoxes and a Button that displays the sum of the two numbers in a Label when the button is clicked.",
              answer: [
                {
                  type: "code",
                  text: `using System;
using System.Windows.Forms;

public class AddForm : Form
{
    private TextBox txtA = new TextBox { Left = 20, Top = 20, Width = 120 };
    private TextBox txtB = new TextBox { Left = 20, Top = 55, Width = 120 };
    private Button btnAdd = new Button { Left = 20, Top = 90, Text = "Add" };
    private Label lblResult = new Label { Left = 20, Top = 130, Width = 200 };

    public AddForm()
    {
        Text = "Adder";
        Controls.Add(txtA);
        Controls.Add(txtB);
        Controls.Add(btnAdd);
        Controls.Add(lblResult);

        btnAdd.Click += BtnAdd_Click;   // wire up the event handler
    }

    private void BtnAdd_Click(object sender, EventArgs e)
    {
        if (int.TryParse(txtA.Text, out int a) &&
            int.TryParse(txtB.Text, out int b))
        {
            lblResult.Text = "Sum = " + (a + b);
        }
        else
        {
            lblResult.Text = "Please enter two whole numbers";
        }
    }

    [STAThread]
    static void Main() => Application.Run(new AddForm());
}`,
                },
                {
                  type: "note",
                  text: "Using int.TryParse validates the input rather than crashing on non-numeric text — a good GUI practice.",
                },
              ],
            },
            {
              label: "(c)",
              marks: 6,
              prompt:
                "Explain the relationship between events and delegates in .NET, using the button click as an example.",
              answer: [
                {
                  type: "p",
                  text: "A delegate is a type-safe reference to a method. An event is a delegate-based mechanism that lets a publisher notify subscribers. The Button exposes a Click event; subscribing with += attaches a handler whose signature matches the event's delegate type (EventHandler). When the button is clicked it invokes the delegate, which calls every subscribed handler.",
                },
                {
                  type: "code",
                  text: `// EventHandler is the delegate type; the handler matches its signature
btnAdd.Click += BtnAdd_Click;

private void BtnAdd_Click(object sender, EventArgs e)
{
    // runs when the button is clicked
}`,
                },
              ],
            },
          ],
          guide: [
            "(a) marks for describing the message loop/event model and naming four controls with correct properties.",
            "(b) marks for a working form: controls created, added to the form, click handler wired and the sum displayed.",
            "(c) marks require the publisher/subscriber idea and the delegate-as-signature role of the handler.",
          ],
        },

        /* ---------------------- Language interoperability --------------- */
        {
          n: "Question 6",
          title: "Language Interoperability",
          marks: 20,
          parts: [
            {
              label: "(a)",
              marks: 6,
              prompt:
                "Explain what language interoperability means and how the .NET Framework achieves it.",
              answer: [
                {
                  type: "p",
                  text: "Language interoperability means that code written in one .NET language can be used from another. It is achieved because every .NET compiler produces Common Intermediate Language (CIL) and standard metadata rather than native machine code. The CLR executes the common IL, the CTS gives every language one shared type model, and the CLS defines the portable subset of that model.",
                },
                {
                  type: "list",
                  items: [
                    "All languages compile to the same IL, so the runtime treats them identically.",
                    "Metadata describes types and members in a language-neutral way, enabling cross-language discovery.",
                    "Cross-language inheritance and exceptions work because types comply with the CTS/CLS.",
                  ],
                },
              ],
            },
            {
              label: "(b)",
              marks: 7,
              prompt:
                "Explain Platform Invocation Services (P/Invoke) and give a C# example that calls a function from a native Windows library.",
              answer: [
                {
                  type: "p",
                  text: "P/Invoke lets managed code call functions exported by unmanaged DLLs (for example the Windows API). The extern method is declared with the DllImport attribute, which names the library and (optionally) the calling convention. Marshalling converts data between managed and unmanaged representations.",
                },
                {
                  type: "code",
                  text: `using System.Runtime.InteropServices;

class Native
{
    // Declare the unmanaged Win32 function
    [DllImport("user32.dll", CharSet = CharSet.Unicode)]
    public static extern int MessageBox(
        IntPtr hWnd, string text, string caption, uint type);
}

class Program
{
    static void Main() =>
        Native.MessageBox(IntPtr.Zero, "Hello from P/Invoke", "Native", 0);
}`,
                },
              ],
            },
            {
              label: "(c)",
              marks: 7,
              prompt:
                "Describe how a component written in one .NET language can be consumed by another, and give an example.",
              answer: [
                {
                  type: "p",
                  text: "Because all .NET languages compile to IL and expose metadata, a class in a compiled assembly can be referenced from any language. For example, a VB.NET class library can be added as a reference in a C# project and its public types used directly — no wrappers are needed, provided the public members are CLS-compliant.",
                },
                {
                  type: "code",
                  text: `' VB.NET library (Maths.vb)
Public Class Maths
    Public Function Add(a As Integer, b As Integer) As Integer
        Return a + b
    End Function
End Class

// C# consumer, after adding a reference to the VB assembly
var maths = new Maths();
int result = maths.Add(3, 4);   // 7`,
                },
              ],
            },
          ],
          guide: [
            "(a) marks for IL + metadata + CLR/CTS/CLS as the enabling mechanism.",
            "(b) marks for DllImport/extern and a valid native call (user32/kernel32).",
            "(c) marks for the assembly-reference explanation plus a concrete cross-language example.",
          ],
        },
      ],
    },
  ],
};

var BIT_SOURCES = [
  {
    label:
      "Scribd — BIT 2323 Application Programming II, Year III Semester II 2019",
    url: "https://www.scribd.com/document/1075612242/BIT-2323-Application-Programming-II-Year-III-Semester-II-2019",
  },
  {
    label:
      "Studocu — Application Programming II notes (Multimedia University of Kenya)",
    url: "https://www.studocu.com/row/document/multimedia-university-of-kenya/information-technology/application-programming-ii-notes/34216602",
  },
];
