/* ==========================================================================
   C# Interview Prep -- content + logic
   ========================================================================== */

/* ------------------------------------------------------------------ Q & A */

var CSHARP_CATEGORIES = [
  "Fundamentals",
  "OOP",
  "Value & Reference Types",
  "Collections & LINQ",
  "Async & Concurrency",
  "Exceptions & Memory",
  "Advanced C#",
];

var CSHARP_QUESTIONS = [
  /* ---------------------------- Fundamentals ---------------------------- */
  {
    cat: "Fundamentals",
    level: "basic",
    q: "What is C# and what kind of language is it?",
    tags: ["language", "CLR", ".NET"],
    answer: [
      {
        type: "p",
        text: "C# is a modern, statically typed, object-oriented language created by Microsoft (Anders Hejlsberg, 2000). It runs on the .NET runtime and compiles to an intermediate language (IL) that the Common Language Runtime (CLR) executes via just-in-time compilation.",
      },
      {
        type: "list",
        items: [
          "Multi-paradigm: object-oriented, functional and generic styles.",
          "Garbage-collected and memory-safe.",
          "Cross-platform via .NET (Windows, Linux, macOS).",
          "Used for web (ASP.NET Core), desktop, games (Unity), mobile and cloud.",
        ],
      },
    ],
  },
  {
    cat: "Fundamentals",
    level: "intermediate",
    q: "What is the difference between const and readonly?",
    tags: ["const", "readonly", "compile-time"],
    answer: [
      {
        type: "p",
        text: "Both create values that cannot change, but the timing and scope differ.",
      },
      {
        type: "list",
        items: [
          "const is resolved at compile time, is implicitly static, and can only be assigned primitives, string or null.",
          "readonly is resolved at runtime, can be set once in a field initialiser or constructor, and can be any type (including reference types).",
          "const values are baked into the assemblies that reference them; changing a const requires recompiling dependents.",
        ],
      },
      {
        type: "code",
        text: `public class Circle
{
    public const double Pi = 3.14159;        // compile-time
    public readonly DateTime Created;        // set in constructor

    public Circle() => Created = DateTime.Now;
}`,
      },
    ],
  },
  {
    cat: "Fundamentals",
    level: "basic",
    q: "What is a namespace and why do we use it?",
    tags: ["namespace", "organise"],
    answer: [
      {
        type: "p",
        text: "A namespace groups related types under a qualified name to avoid naming collisions and to organise code. You import members with a using directive.",
      },
      {
        type: "code",
        text: `namespace Shop.Orders
{
    public class Order { }
}

// elsewhere
using Shop.Orders;
var o = new Order();`,
      },
    ],
  },
  {
    cat: "Fundamentals",
    level: "intermediate",
    q: "What is the difference between string and StringBuilder?",
    tags: ["string", "immutability", "performance"],
    answer: [
      {
        type: "p",
        text: "string is immutable: every concatenation creates a new object, so building a large string in a loop allocates repeatedly. StringBuilder keeps a mutable buffer and is far more efficient for repeated concatenation.",
      },
      {
        type: "code",
        text: `// O(n^2)-ish: allocates a new string each pass
string s = "";
for (int i = 0; i < 10000; i++) s += i;

// Efficient: one growing buffer
var sb = new System.Text.StringBuilder();
for (int i = 0; i < 10000; i++) sb.Append(i);
string result = sb.ToString();`,
      },
    ],
  },
  {
    cat: "Fundamentals",
    level: "basic",
    q: "What is the var keyword? Is C# dynamically typed because of it?",
    tags: ["var", "inference", "dynamic"],
    answer: [
      {
        type: "p",
        text: "var is implicitly typed local variable declaration: the compiler infers the type from the right-hand side at compile time. It is still statically typed -- var is not dynamic and has no runtime cost.",
      },
      {
        type: "code",
        text: `var list = new List<int>();  // compiler sees List<int>
// list = "text";            // compile error -- still strongly typed

dynamic d = 1;               // dynamic is resolved at runtime
d = "now a string";          // allowed, but loses compile-time safety`,
      },
    ],
  },
  {
    cat: "Fundamentals",
    level: "intermediate",
    q: "What does the using statement do, and how does it differ from the using directive?",
    tags: ["using", "IDisposable", "resource"],
    answer: [
      {
        type: "p",
        text: "The using directive imports a namespace. The using statement guarantees Dispose() is called on an IDisposable when the block ends, even if an exception is thrown.",
      },
      {
        type: "code",
        text: `using System.IO;               // directive: import namespace

using (var reader = new StreamReader("file.txt"))  // statement
{
    string line = reader.ReadLine();
}   // reader.Dispose() called here automatically

// C# 8+ using declaration form:
using var writer = new StreamWriter("out.txt");`,
      },
    ],
  },

  /* --------------------------------- OOP -------------------------------- */
  {
    cat: "OOP",
    level: "basic",
    q: "Explain the four pillars of OOP and how C# supports them.",
    tags: ["encapsulation", "inheritance", "polymorphism", "abstraction"],
    answer: [
      {
        type: "list",
        items: [
          "Encapsulation -- access modifiers (private, public, protected, internal) hide state and exposes controlled properties.",
          "Inheritance -- the : base syntax lets a class derive from another (single inheritance).",
          "Polymorphism -- virtual/override for runtime dispatch, and overloading for compile-time.",
          "Abstraction -- abstract classes and interfaces define contracts without full implementation.",
        ],
      },
    ],
  },
  {
    cat: "OOP",
    level: "intermediate",
    q: "When would you use an abstract class instead of an interface?",
    tags: ["abstract", "interface"],
    answer: [
      {
        type: "p",
        text: "Use an abstract class when related types share common state and partial implementation. Use an interface when unrelated types must share a capability or contract.",
      },
      {
        type: "list",
        items: [
          "A class can inherit from only one base class but can implement many interfaces.",
          "Abstract classes may have fields, constructors and protected members; interfaces (before C# 8) could not.",
          "Since C# 8, interfaces can declare default method implementations, blurring the line -- but they still cannot hold instance state.",
        ],
      },
    ],
  },
  {
    cat: "OOP",
    level: "intermediate",
    q: "What do virtual, override and new mean on methods?",
    tags: ["virtual", "override", "new", "polymorphism"],
    answer: [
      {
        type: "p",
        text: "virtual allows a method to be overridden. override replaces the base implementation and participates in runtime dispatch. new hides the base member without polymorphism.",
      },
      {
        type: "code",
        text: `class Animal
{
    public virtual void Speak() => Console.WriteLine("sound");
}
class Dog : Animal
{
    public override void Speak() => Console.WriteLine("woof");
}
class Cat : Animal
{
    public new void Speak() => Console.WriteLine("meow"); // hides, no dispatch
}

Animal a = new Dog();
a.Speak();               // "woof"  (virtual/override)
Animal c = new Cat();
c.Speak();               // "sound" (new hides, base is used)`,
      },
    ],
  },
  {
    cat: "OOP",
    level: "basic",
    q: "What is a property and what is an auto-implemented property?",
    tags: ["property", "get", "set", "encapsulation"],
    answer: [
      {
        type: "p",
        text: "A property exposes a field-like API backed by get/set accessors, letting you validate or compute values while keeping encapsulation.",
      },
      {
        type: "code",
        text: `public class Person
{
    private string _name;

    public string Name            // full property with validation
    {
        get => _name;
        set => _name = string.IsNullOrWhiteSpace(value)
            ? throw new ArgumentException("Name required")
            : value;
    }

    public int Age { get; set; }        // auto-implemented
    public string Id { get; } = "P-1";  // get-only, set in initialiser
}`,
      },
    ],
  },
  {
    cat: "OOP",
    level: "intermediate",
    q: "What is a sealed class and why use one?",
    tags: ["sealed", "inheritance"],
    answer: [
      {
        type: "p",
        text: "A sealed class cannot be inherited. Sealing communicates that the design is complete, prevents unintended extension, and can let the runtime apply small optimisations. You can also seal an override to stop further overriding.",
      },
      {
        type: "code",
        text: `public sealed class Config { }        // cannot be inherited
// class Sub : Config { }             // compile error`,
      },
    ],
  },
  {
    cat: "OOP",
    level: "advanced",
    q: "What is a partial class used for?",
    tags: ["partial", "codegen"],
    answer: [
      {
        type: "p",
        text: "The partial keyword splits one type across multiple files. It is common with generated code (designers, source generators, EF migrations) so hand-written members live separately from generated ones.",
      },
      {
        type: "code",
        text: `// File1.cs
public partial class Customer { public string Name { get; set; } }

// File2.cs (generated)
public partial class Customer { public int Id { get; set; } }`,
      },
    ],
  },

  /* --------------------------- Value & Reference ------------------------ */
  {
    cat: "Value & Reference Types",
    level: "basic",
    q: "What is the difference between a value type and a reference type?",
    tags: ["struct", "class", "stack", "heap"],
    answer: [
      {
        type: "list",
        items: [
          "Value types (struct, int, double, bool, enum) hold the data directly and are copied on assignment.",
          "Reference types (class, string, array, delegate) hold a reference to the data on the heap; assigning copies the reference, so both variables point to the same object.",
          "Value types are typically stored on the stack (or inline); reference type objects live on the managed heap.",
        ],
      },
      {
        type: "code",
        text: `struct Point { public int X; }
class Box { public int X; }

var p1 = new Point { X = 1 };
var p2 = p1; p2.X = 9;
Console.WriteLine(p1.X);  // 1  (copied)

var b1 = new Box { X = 1 };
var b2 = b1; b2.X = 9;
Console.WriteLine(b1.X);  // 9  (same reference)`,
      },
    ],
  },
  {
    cat: "Value & Reference Types",
    level: "advanced",
    q: "What is boxing and unboxing?",
    tags: ["boxing", "unboxing", "object"],
    answer: [
      {
        type: "p",
        text: "Boxing wraps a value type in an object on the heap. Unboxing extracts the value back out. Boxing allocates and can hurt performance if done in tight loops.",
      },
      {
        type: "code",
        text: `int n = 42;
object o = n;      // boxing   -- heap allocation
int m = (int)o;    // unboxing -- explicit cast required

// Prefer generics to avoid boxing:
var list = new List<int>();   // no boxing
// var list = new ArrayList(); // boxes every int`,
      },
    ],
  },
  {
    cat: "Value & Reference Types",
    level: "intermediate",
    q: "When should you choose a struct over a class?",
    tags: ["struct", "class"],
    answer: [
      {
        type: "list",
        items: [
          "When the type is small (roughly 16 bytes or less), immutable and represents a single value.",
          "When you create many instances and want to avoid heap allocations.",
          "Avoid large structs -- copying them is expensive. Avoid mutable structs -- they cause subtle bugs.",
        ],
      },
    ],
  },
  {
    cat: "Value & Reference Types",
    level: "advanced",
    q: "What is the difference between ref, out and in parameters?",
    tags: ["ref", "out", "in"],
    answer: [
      {
        type: "list",
        items: [
          "ref passes by reference; the variable must be initialised before the call and can be read and written.",
          "out passes by reference but is used for output; the variable need not be initialised and must be assigned inside the method.",
          "in passes by reference as read-only, avoiding a copy for large structs.",
        ],
      },
      {
        type: "code",
        text: `void Double(ref int x) => x *= 2;
void TryParse(string s, out int value) =>
    int.TryParse(s, out value);

bool ok = int.TryParse("123", out int n); // n = 123`,
      },
    ],
  },
  {
    cat: "Value & Reference Types",
    level: "basic",
    q: "string is a reference type -- why does it sometimes behave like a value type?",
    tags: ["string", "immutable"],
    answer: [
      {
        type: "p",
        text: "string is a reference type but it is immutable. There is no operation that can change an existing string, so it is impossible to observe shared mutation. Assignments and comparisons therefore behave intuitively, like a value.",
      },
    ],
  },
  {
    cat: "Value & Reference Types",
    level: "intermediate",
    q: "What are nullable value types and the null-conditional operators?",
    tags: ["nullable", "?", "??", "?."],
    answer: [
      {
        type: "p",
        text: "int? (Nullable<int>) lets a value type be null. The null-conditional (?.) and null-coalescing (??) operators make null-safe access concise.",
      },
      {
        type: "code",
        text: `int? age = null;
int display = age ?? 0;         // 0 if null

string? name = person?.Name;    // null if person is null
person?.SayHello();             // no-op if person is null

// C# 8+ nullable reference types (opt-in):
#nullable enable
string nonNull = "x";           // compiler warns on possible null`,
      },
    ],
  },

  /* --------------------------- Collections & LINQ ----------------------- */
  {
    cat: "Collections & LINQ",
    level: "basic",
    q: "What are the main collection types in C#?",
    tags: ["List", "Dictionary", "HashSet", "collections"],
    answer: [
      {
        type: "list",
        items: [
          "T[] array -- fixed size, fastest indexed access.",
          "List<T> -- resizable, ordered, indexed.",
          "Dictionary<TKey,TValue> -- key/value lookup, very fast.",
          "HashSet<T> -- unique elements, fast membership tests.",
          "Queue<T> / Stack<T> -- FIFO / LIFO.",
          "SortedDictionary / SortedSet -- kept in sorted order.",
        ],
      },
    ],
  },
  {
    cat: "Collections & LINQ",
    level: "basic",
    q: "What is the difference between an array and a List<T>?",
    tags: ["array", "List"],
    answer: [
      {
        type: "p",
        text: "An array has a fixed length chosen at creation. List<T> grows automatically, offers Add/Remove/Insert, and is the default choice unless you need raw performance or a fixed size.",
      },
    ],
  },
  {
    cat: "Collections & LINQ",
    level: "basic",
    q: "What is LINQ?",
    tags: ["LINQ", "query", "lambda"],
    answer: [
      {
        type: "p",
        text: "Language Integrated Query (LINQ) is a set of extension methods and query syntax for querying any IEnumerable<T> -- in-memory collections, databases (via EF Core) or XML -- using a uniform syntax.",
      },
      {
        type: "code",
        text: `var numbers = new[] { 5, 1, 8, 3, 9, 2 };

// Method (fluent) syntax
var evens = numbers
    .Where(n => n % 2 == 0)
    .OrderBy(n => n)
    .Select(n => n * 10)
    .ToList();                       // [20, 80]

// Query syntax
var q = from n in numbers
        where n > 4
        orderby n
        select n;`,
      },
    ],
  },
  {
    cat: "Collections & LINQ",
    level: "advanced",
    q: "What is deferred execution in LINQ and why does it matter?",
    tags: ["deferred", "lazy", "LINQ"],
    answer: [
      {
        type: "p",
        text: "LINQ operators such as Where and Select do not run when defined; they build a query that executes when enumerated (foreach, ToList, Count, etc.). This enables composition and efficiency, but can surprise you if the underlying data changes, or cause a query to run multiple times.",
      },
      {
        type: "code",
        text: `var nums = new List<int> { 1, 2, 3 };
var query = nums.Where(n => n > 1);  // nothing runs yet
nums.Add(4);                         // mutation before enumeration
foreach (var n in query)             // runs now: 2, 3, 4
    Console.WriteLine(n);`,
      },
    ],
  },
  {
    cat: "Collections & LINQ",
    level: "intermediate",
    q: "What is the difference between IEnumerable<T> and IQueryable<T>?",
    tags: ["IEnumerable", "IQueryable", "EF Core"],
    answer: [
      {
        type: "list",
        items: [
          "IEnumerable<T> executes queries in memory (LINQ to Objects).",
          "IQueryable<T> builds an expression tree that a provider translates to another language, e.g. SQL, so filtering happens at the data source.",
          "Using IEnumerable on a database set can pull all rows into memory before filtering -- a common performance bug.",
        ],
      },
    ],
  },
  {
    cat: "Collections & LINQ",
    level: "intermediate",
    q: "Dictionary<TKey,TValue> vs Hashtable?",
    tags: ["Dictionary", "Hashtable", "generics"],
    answer: [
      {
        type: "p",
        text: "Dictionary<TKey,TValue> is the modern, generic, type-safe choice. Hashtable is the older non-generic collection that stores object and causes boxing -- prefer Dictionary unless you must target legacy APIs.",
      },
    ],
  },

  /* --------------------------- Async & Concurrency ---------------------- */
  {
    cat: "Async & Concurrency",
    level: "intermediate",
    q: "What does async/await actually do?",
    tags: ["async", "await", "Task"],
    answer: [
      {
        type: "p",
        text: "async marks a method that can suspend. await releases the current thread while an asynchronous operation runs and resumes the method when it completes. It does not create a thread by itself -- it frees one while waiting, which is ideal for I/O-bound work.",
      },
      {
        type: "code",
        text: `public async Task<string> FetchAsync(HttpClient http)
{
    // thread is released here while the request is in flight
    string body = await http.GetStringAsync("https://example.com");
    return body;
}`,
      },
    ],
  },
  {
    cat: "Async & Concurrency",
    level: "intermediate",
    q: "What is the difference between a Thread and a Task?",
    tags: ["Thread", "Task", "thread pool"],
    answer: [
      {
        type: "list",
        items: [
          "Thread is a low-level OS thread you manage directly -- expensive to create.",
          "Task represents an asynchronous operation and is usually scheduled on the thread pool.",
          "Task supports composition (await, WhenAll, continuations, cancellation) and is the recommended abstraction.",
        ],
      },
    ],
  },
  {
    cat: "Async & Concurrency",
    level: "advanced",
    q: "What is the difference between async void and async Task?",
    tags: ["async void", "Task", "exception"],
    answer: [
      {
        type: "p",
        text: "async Task returns an awaitable you can await and whose exceptions can be caught by the caller. async void should be used only for event handlers: it cannot be awaited and its exceptions are raised on the SynchronizationContext and can crash the app.",
      },
      {
        type: "code",
        text: `async Task DoWorkAsync() { await Task.Delay(100); }  // prefer

async void Button_Click(object s, EventArgs e)        // event handlers only
{
    await DoWorkAsync();
}`,
      },
    ],
  },
  {
    cat: "Async & Concurrency",
    level: "advanced",
    q: "What causes a deadlock with .Result or .Wait() in async code?",
    tags: ["deadlock", "Result", "ConfigureAwait"],
    answer: [
      {
        type: "p",
        text: "On a UI or classic ASP.NET context, awaiting captures the current SynchronizationContext. If you block the thread with .Result or .Wait(), the continuation tries to resume on that same blocked thread -- a deadlock. The fix is to be async all the way, or use ConfigureAwait(false) in library code.",
      },
      {
        type: "code",
        text: `// Deadlock risk on a UI thread:
var data = GetDataAsync().Result;

// Safe: await propagates upward
var data2 = await GetDataAsync();

// In library code where context doesn't matter:
var data3 = await GetDataAsync().ConfigureAwait(false);`,
      },
    ],
  },
  {
    cat: "Async & Concurrency",
    level: "intermediate",
    q: "What does Task.Run do, and when should you use it?",
    tags: ["Task.Run", "CPU-bound"],
    answer: [
      {
        type: "p",
        text: "Task.Run queues work onto the thread pool, offloading it from the current thread. Use it for CPU-bound work (e.g. in a UI app) or to call synchronous APIs from an async path. Do not use it to wrap already-async I/O methods.",
      },
    ],
  },
  {
    cat: "Async & Concurrency",
    level: "advanced",
    q: "How do you run multiple async operations concurrently?",
    tags: ["WhenAll", "WhenAny", "concurrency"],
    answer: [
      {
        type: "p",
        text: "Start the tasks first, then await them together with Task.WhenAll to run concurrently instead of sequentially. Task.WhenAny waits for the first to finish.",
      },
      {
        type: "code",
        text: `// Sequential -- slow
var a = await GetAAsync();
var b = await GetBAsync();

// Concurrent -- both start together
var taskA = GetAAsync();
var taskB = GetBAsync();
await Task.WhenAll(taskA, taskB);
var (ra, rb) = (taskA.Result, taskB.Result);`,
      },
    ],
  },

  /* --------------------------- Exceptions & Memory ---------------------- */
  {
    cat: "Exceptions & Memory",
    level: "basic",
    q: "Describe try / catch / finally and exception filters.",
    tags: ["try", "catch", "finally", "when"],
    answer: [
      {
        type: "p",
        text: "try wraps code that may throw. catch handles specific exception types. finally always runs and is used for cleanup. C# also supports exception filters with when.",
      },
      {
        type: "code",
        text: `try
{
    RiskyOperation();
}
catch (IOException ex) when (ex.Message.Contains("disk"))
{
    Console.WriteLine("Disk problem");
}
catch (Exception ex)
{
    Console.WriteLine("Other: " + ex.Message);
}
finally
{
    Cleanup();
}`,
      },
    ],
  },
  {
    cat: "Exceptions & Memory",
    level: "intermediate",
    q: "Does C# have checked exceptions like Java?",
    tags: ["checked", "Java", "exception"],
    answer: [
      {
        type: "p",
        text: "No. C# does not have checked exceptions. The compiler does not force you to declare or catch exceptions, which keeps signatures clean but means you must handle failures by discipline rather than by compiler enforcement.",
      },
    ],
  },
  {
    cat: "Exceptions & Memory",
    level: "advanced",
    q: "What is the difference between throw; and throw ex;?",
    tags: ["throw", "stack trace"],
    answer: [
      {
        type: "p",
        text: "throw; re-throws the current exception and preserves the original stack trace. throw ex; resets the stack trace to the current line, destroying the origin information needed to debug. Use throw; to propagate.",
      },
      {
        type: "code",
        text: `catch (Exception ex)
{
    Log(ex);
    throw;      // correct: keeps original stack trace
    // throw ex; // wrong: loses the original trace
}`,
      },
    ],
  },
  {
    cat: "Exceptions & Memory",
    level: "intermediate",
    q: "When should you create a custom exception?",
    tags: ["custom exception", "domain"],
    answer: [
      {
        type: "p",
        text: "Create a custom exception when callers need to distinguish a specific, domain-level failure and react to it differently. Derive from Exception (checked-style, explicitly handled) or from a more specific base so it can be caught precisely.",
      },
      {
        type: "list",
        items: [
          "Name it with an Exception suffix, e.g. InsufficientFundsException.",
          "Provide the standard constructors (message, inner exception).",
          "Use built-in exceptions (ArgumentException, InvalidOperationException) when they already convey the meaning -- do not reinvent them.",
        ],
      },
      {
        type: "code",
        text: `public class InsufficientFundsException : Exception
{
    public InsufficientFundsException(string message)
        : base(message) { }
}

throw new InsufficientFundsException("Balance too low");`,
      },
    ],
  },
  {
    cat: "Exceptions & Memory",
    level: "intermediate",
    q: "How does garbage collection work in .NET?",
    tags: ["GC", "heap", "generations"],
    answer: [
      {
        type: "p",
        text: "The GC automatically reclaims memory for objects that are no longer reachable. It uses a generational model (Gen 0, 1, 2) with a large object heap. It does not handle unmanaged resources -- those need IDisposable/finalizers.",
      },
      {
        type: "list",
        items: [
          "Gen 0 -- short-lived objects, collected most often.",
          "Gen 1 -- a buffer between short and long lived.",
          "Gen 2 -- long-lived objects, collected rarely.",
          "GC.Collect() forces a collection but should almost never be called manually.",
        ],
      },
    ],
  },
  {
    cat: "Exceptions & Memory",
    level: "advanced",
    q: "What is IDisposable and the dispose pattern?",
    tags: ["IDisposable", "Dispose", "finalizer"],
    answer: [
      {
        type: "p",
        text: "IDisposable provides a Dispose() method to release unmanaged resources (file handles, sockets) deterministically. Use the using statement/declaration to call it automatically. A finalizer is a safety net but runs non-deterministically.",
      },
      {
        type: "code",
        text: `public class ResourceHolder : IDisposable
{
    private readonly FileStream _stream = File.OpenRead("f");

    public void Dispose() => _stream.Dispose();
}

using var holder = new ResourceHolder(); // disposed at scope end`,
      },
    ],
  },

  /* ----------------------------- Advanced C# ---------------------------- */
  {
    cat: "Advanced C#",
    level: "intermediate",
    q: "What is a delegate?",
    tags: ["delegate", "Func", "Action"],
    answer: [
      {
        type: "p",
        text: "A delegate is a type-safe reference to a method. Built-in generics Func<> and Action<> cover most needs, and lambdas create delegates inline.",
      },
      {
        type: "code",
        text: `Func<int, int, int> add = (a, b) => a + b;
Console.WriteLine(add(2, 3));      // 5

Action<string> log = Console.WriteLine;
log("hello");

// Multicast: several methods, invoked in order
Action multi = () => Console.Write("A");
multi += () => Console.Write("B");
multi();                            // AB`,
      },
    ],
  },
  {
    cat: "Advanced C#",
    level: "intermediate",
    q: "What is an event and how does it differ from a delegate?",
    tags: ["event", "delegate", "publisher"],
    answer: [
      {
        type: "p",
        text: "An event is a delegate field with restricted access: outside code can only subscribe (+=) or unsubscribe (-=); only the declaring class can raise it. This enforces the publisher/subscriber pattern safely.",
      },
      {
        type: "code",
        text: `public class Button
{
    public event EventHandler? Clicked;   // subscribers add handlers

    public void Click() => Clicked?.Invoke(this, EventArgs.Empty);
}

var b = new Button();
b.Clicked += (s, e) => Console.WriteLine("clicked");
b.Click();`,
      },
    ],
  },
  {
    cat: "Advanced C#",
    level: "basic",
    q: "Compare == and Equals().",
    tags: ["equals", "==", "reference"],
    answer: [
      {
        type: "p",
        text: "For reference types, == compares references by default unless an operator is overloaded, while Equals() can be overridden to compare values. string overloads == to compare content, which is why string comparison 'just works'.",
      },
      {
        type: "code",
        text: `var a = new Person { Name = "Ana" };
var b = new Person { Name = "Ana" };
Console.WriteLine(a == b);        // false (different references)
Console.WriteLine(a.Equals(b));   // true if Equals is overridden

// Overriding value equality: also override GetHashCode
public override bool Equals(object? o) =>
    o is Person p && p.Name == Name;
public override int GetHashCode() => Name.GetHashCode();`,
      },
    ],
  },
  {
    cat: "Advanced C#",
    level: "intermediate",
    q: "What are extension methods?",
    tags: ["extension", "static", "LINQ"],
    answer: [
      {
        type: "p",
        text: "Extension methods add methods to an existing type without modifying it. They are static methods in a static class where the first parameter is prefixed with this. LINQ is built entirely from them.",
      },
      {
        type: "code",
        text: `public static class StringExtensions
{
    public static bool IsPalindrome(this string s)
    {
        var r = new string(s.Reverse().ToArray());
        return s == r;
    }
}

"level".IsPalindrome();   // true`,
      },
    ],
  },
  {
    cat: "Advanced C#",
    level: "advanced",
    q: "What is a generic constraint and why use generics at all?",
    tags: ["generic", "where", "type safety"],
    answer: [
      {
        type: "p",
        text: "Generics give compile-time type safety and avoid boxing/casting. Constraints restrict which type arguments are allowed and unlock capabilities such as calling members.",
      },
      {
        type: "code",
        text: `where T : class          // must be a reference type
where T : struct         // must be a value type
where T : new()          // must have a parameterless constructor
where T : IComparable<T> // must implement the interface

public T Max<T>(T a, T b) where T : IComparable<T>
    => a.CompareTo(b) > 0 ? a : b;`,
      },
    ],
  },
  {
    cat: "Advanced C#",
    level: "advanced",
    q: "What is reflection and when is it useful?",
    tags: ["reflection", "metadata", "Type"],
    answer: [
      {
        type: "p",
        text: "Reflection inspects and manipulates types, members and attributes at runtime. It powers serializers, dependency injection containers, ORMs and unit-test frameworks. It is powerful but slower than direct code, so use it sparingly.",
      },
      {
        type: "code",
        text: `Type t = typeof(Person);
foreach (var prop in t.GetProperties())
    Console.WriteLine(prop.Name);

object obj = Activator.CreateInstance(t);   // create by name`,
      },
    ],
  },
];

/* ------------------------------------------------------- Simple programs */

var CSHARP_PROGRAMS = [
  {
    title: "Hello, World!",
    level: "basic",
    desc: "The smallest complete C# program, using top-level statements.",
    concepts: ["Console", "top-level statements"],
    code: `Console.WriteLine("Hello, World!");

// Equivalent class-based form:
// class Program
// {
//     static void Main() => Console.WriteLine("Hello, World!");
// }`,
    output: `Hello, World!`,
  },
  {
    title: "Even or Odd",
    level: "basic",
    desc: "Read a number and decide whether it is even or odd using the modulus operator.",
    concepts: ["if/else", "modulus"],
    code: `Console.Write("Enter a number: ");
int n = int.Parse(Console.ReadLine()!);

if (n % 2 == 0)
    Console.WriteLine(n + " is even");
else
    Console.WriteLine(n + " is odd");`,
    output: `Enter a number: 7
7 is odd`,
  },
  {
    title: "Sum and Average of an Array",
    level: "basic",
    desc: "Compute the total and average of a set of numbers using LINQ.",
    concepts: ["arrays", "LINQ", "Average"],
    code: `int[] scores = { 72, 85, 90, 66, 78 };

int total = scores.Sum();
double average = scores.Average();

Console.WriteLine("Total:   " + total);
Console.WriteLine("Average: " + average.ToString("0.0"));`,
    output: `Total:   391
Average: 78.2`,
  },
  {
    title: "FizzBuzz",
    level: "basic",
    desc: "The classic screening problem: print numbers 1–100, but Fizz for multiples of 3, Buzz for 5, FizzBuzz for both.",
    concepts: ["loop", "modulus", "if/else"],
    code: `for (int i = 1; i <= 100; i++)
{
    if (i % 15 == 0)      Console.WriteLine("FizzBuzz");
    else if (i % 3 == 0)  Console.WriteLine("Fizz");
    else if (i % 5 == 0)  Console.WriteLine("Buzz");
    else                  Console.WriteLine(i);
}`,
    output: `1
2
Fizz
4
Buzz
Fizz
7
...`,
  },
  {
    title: "Factorial (Iterative & Recursive)",
    level: "intermediate",
    desc: "Two ways to compute n factorial, comparing a loop with recursion.",
    concepts: ["recursion", "loop", "overflow"],
    code: `static long FactorialIterative(int n)
{
    long result = 1;
    for (int i = 2; i <= n; i++) result *= i;
    return result;
}

static long FactorialRecursive(int n)
{
    if (n <= 1) return 1;          // base case
    return n * FactorialRecursive(n - 1);
}

Console.WriteLine(FactorialIterative(5));  // 120
Console.WriteLine(FactorialRecursive(5));  // 120`,
    output: `120
120`,
  },
  {
    title: "Fibonacci Sequence",
    level: "intermediate",
    desc: "Generate the first n Fibonacci numbers with an efficient iterative approach.",
    concepts: ["loop", "sequence"],
    code: `static void PrintFibonacci(int count)
{
    long a = 0, b = 1;
    for (int i = 0; i < count; i++)
    {
        Console.Write(a + " ");
        (a, b) = (b, a + b);   // tuple swap
    }
}

PrintFibonacci(10);`,
    output: `0 1 1 2 3 5 8 13 21 34`,
  },
  {
    title: "Palindrome Check",
    level: "basic",
    desc: "Test whether a string reads the same forwards and backwards.",
    concepts: ["string", "reverse", "comparison"],
    code: `static bool IsPalindrome(string text)
{
    var cleaned = new string(text
        .Where(char.IsLetterOrDigit)
        .Select(char.ToLower)
        .ToArray());

    var reversed = new string(cleaned.Reverse().ToArray());
    return cleaned == reversed;
}

Console.WriteLine(IsPalindrome("A man, a plan, a canal: Panama")); // true`,
    output: `True`,
  },
  {
    title: "Reverse a String",
    level: "basic",
    desc: "Reverse the characters of a string using System.Linq.",
    concepts: ["string", "LINQ", "Reverse"],
    code: `string input = "programming";
string reversed = new string(input.Reverse().ToArray());

Console.WriteLine(input);
Console.WriteLine(reversed);`,
    output: `programming
gnimmargorp`,
  },
  {
    title: "Prime Number Check",
    level: "intermediate",
    desc: "Efficiently test primality by checking divisors only up to the square root.",
    concepts: ["loop", "Math", "optimisation"],
    code: `static bool IsPrime(int n)
{
    if (n < 2) return false;
    if (n == 2) return true;
    if (n % 2 == 0) return false;

    for (int i = 3; (long)i * i <= n; i += 2)
        if (n % i == 0) return false;

    return true;
}

Console.WriteLine(IsPrime(97));   // True
Console.WriteLine(IsPrime(100));  // False`,
    output: `True
False`,
  },
  {
    title: "Bubble Sort",
    level: "intermediate",
    desc: "Sort an array in place with the classic bubble sort algorithm.",
    concepts: ["arrays", "sorting", "nested loops"],
    code: `static void BubbleSort(int[] a)
{
    for (int i = 0; i < a.Length - 1; i++)
    {
        bool swapped = false;
        for (int j = 0; j < a.Length - 1 - i; j++)
        {
            if (a[j] > a[j + 1])
            {
                (a[j], a[j + 1]) = (a[j + 1], a[j]);
                swapped = true;
            }
        }
        if (!swapped) break;   // already sorted
    }
}

int[] data = { 5, 1, 4, 2, 8 };
BubbleSort(data);
Console.WriteLine(string.Join(", ", data));`,
    output: `1, 2, 4, 5, 8`,
  },
  {
    title: "Swap Two Numbers (Without a Temp Variable)",
    level: "basic",
    desc: "Swap two values using tuple assignment or arithmetic.",
    concepts: ["tuple", "swap"],
    code: `int a = 10, b = 20;

// Idiomatic C# tuple swap
(a, b) = (b, a);

Console.WriteLine("a = " + a);   // 20
Console.WriteLine("b = " + b);   // 10`,
    output: `a = 20
b = 10`,
  },
  {
    title: "Temperature Converter",
    level: "basic",
    desc: "Convert between Celsius and Fahrenheit with simple methods.",
    concepts: ["methods", "formula", "double"],
    code: `static double CelsiusToFahrenheit(double c) => c * 9 / 5 + 32;
static double FahrenheitToCelsius(double f) => (f - 32) * 5 / 9;

Console.WriteLine(CelsiusToFahrenheit(100).ToString("0.0")); // 212.0
Console.WriteLine(FahrenheitToCelsius(32).ToString("0.0"));   // 0.0`,
    output: `212.0
0.0`,
  },
  {
    title: "Word Frequency Counter",
    level: "advanced",
    desc: "Count how often each word appears using a Dictionary, then report the top results with LINQ.",
    concepts: ["Dictionary", "LINQ", "string.Split"],
    code: `string text = "the quick brown fox the lazy dog the fox";

var counts = new Dictionary<string, int>();
foreach (var word in text.Split(' ', StringSplitOptions.RemoveEmptyEntries))
{
    counts[word] = counts.GetValueOrDefault(word) + 1;
}

foreach (var pair in counts.OrderByDescending(p => p.Value))
    Console.WriteLine(pair.Key + ": " + pair.Value);`,
    output: `the: 3
fox: 2
quick: 1
brown: 1
lazy: 1
dog: 1`,
  },
  {
    title: "Simple Calculator",
    level: "intermediate",
    desc: "A switch-based calculator that performs a chosen operation on two numbers.",
    concepts: ["switch", "operators", "methods"],
    code: `static double Calculate(double a, double b, char op) => op switch
{
    '+' => a + b,
    '-' => a - b,
    '*' => a * b,
    '/' => b != 0 ? a / b : throw new DivideByZeroException(),
    _   => throw new ArgumentException("Unknown operator")
};

Console.WriteLine(Calculate(12, 4, '*'));   // 48
Console.WriteLine(Calculate(12, 4, '/'));   // 3`,
    output: `48
3`,
  },
  {
    title: "Count Vowels in a String",
    level: "basic",
    desc: "Count vowel characters using LINQ and a lookup.",
    concepts: ["LINQ", "char", "Count"],
    code: `string sentence = "The quick brown fox";
string vowels = "aeiou";
int count = sentence.ToLower().Count(c => vowels.Contains(c));

Console.WriteLine("Vowels: " + count);`,
    output: `Vowels: 5`,
  },
  {
    title: "Find Max and Min in an Array",
    level: "basic",
    desc: "Locate the largest and smallest values using built-in methods or LINQ.",
    concepts: ["arrays", "LINQ", "Max", "Min"],
    code: `int[] numbers = { -3, 42, 7, 0, 19, -8, 55 };

Console.WriteLine("Max: " + numbers.Max());   // 55
Console.WriteLine("Min: " + numbers.Min());   // -8

// Manual loop equivalent
int max = numbers[0];
foreach (int n in numbers)
    if (n > max) max = n;
Console.WriteLine("Max by loop: " + max);`,
    output: `Max: 55
Min: -8
Max by loop: 55`,
  },
];
