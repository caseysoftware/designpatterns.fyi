/** Source of truth for the first-pass pattern library. Summaries are original. */

export const categories = [
  {
    slug: "creational",
    name: "Creational",
    scale: "design",
    summary:
      "Patterns that decide how objects, aggregates, and families of objects come into existence.",
  },
  {
    slug: "structural",
    name: "Structural",
    scale: "design",
    summary:
      "Patterns that compose classes and objects into larger structures while keeping those structures flexible.",
  },
  {
    slug: "behavioral",
    name: "Behavioral",
    scale: "design",
    summary:
      "Patterns that assign responsibilities and describe how objects collaborate.",
  },
  {
    slug: "concurrency",
    name: "Concurrency",
    scale: "design",
    summary:
      "Patterns for threads, locks, asynchronous work, and safe sharing of mutable state.",
  },
  {
    slug: "architectural",
    name: "Architectural",
    scale: "architecture",
    summary:
      "System-level structures and styles: layers, pipelines, brokers, and the overall shape of an application.",
  },
  {
    slug: "enterprise",
    name: "Enterprise application",
    scale: "architecture",
    summary:
      "Patterns for data-rich business applications: domain logic, persistence, web presentation, and session state.",
  },
  {
    slug: "integration",
    name: "Integration",
    scale: "architecture",
    summary:
      "Patterns for connecting independent applications, especially through asynchronous messaging.",
  },
  {
    slug: "distributed",
    name: "Distributed and cloud",
    scale: "architecture",
    summary:
      "Patterns for remote calls, partial failure, scaling, and coordination across machines.",
  },
  {
    slug: "cloud",
    name: "Cloud Design Patterns",
    scale: "architecture",
    summary:
      "Patterns for applications that run on cloud platforms: elasticity, tenancy, managed services, and the failures those environments make routine.",
  },
  {
    slug: "resource-management",
    name: "Resource management",
    scale: "design",
    summary:
      "Patterns for acquiring, sharing, caching, pooling, and releasing scarce resources.",
  },
  {
    slug: "domain-modeling",
    name: "Domain modeling",
    scale: "design",
    summary:
      "Patterns for expressing a domain model and for drawing boundaries between models.",
  },
  {
    slug: "responsibility",
    name: "Responsibility assignment",
    scale: "design",
    summary:
      "GRASP principles for deciding which object should own a given responsibility.",
  },
];

export const catalogs = [
  {
    slug: "gof",
    name: "Design Patterns (Gang of Four)",
    shortName: "Gang of Four Design Patterns",
    year: 1994,
    authors: "Gamma, Helm, Johnson, Vlissides",
    url: "https://en.wikipedia.org/wiki/Design_Patterns",
    summary:
      "The 23 classic object-oriented patterns, grouped as creational, structural, and behavioral.",
  },
  {
    slug: "wikipedia",
    name: "Wikipedia: Software design pattern",
    shortName: "Wikipedia design patterns",
    year: 2026,
    authors: "Wikipedia contributors",
    url: "https://en.wikipedia.org/wiki/Software_design_pattern",
    summary:
      "A public survey of GoF patterns plus later creational, structural, behavioral, and concurrency patterns.",
  },
  {
    slug: "posa1",
    name: "POSA Volume 1: A System of Patterns",
    shortName: "POSA Volume 1",
    year: 1996,
    authors: "Buschmann, Meunier, Rohnert, Sommerlad, Stal",
    url: "https://en.wikipedia.org/wiki/Pattern-Oriented_Software_Architecture",
    summary:
      "Architectural patterns, design patterns, and idioms spanning structural decomposition, distribution, and interactive systems.",
  },
  {
    slug: "posa2",
    name: "POSA Volume 2: Concurrent and Networked Objects",
    shortName: "POSA Volume 2",
    year: 2000,
    authors: "Schmidt, Stal, Rohnert, Buschmann",
    url: "https://en.wikipedia.org/wiki/Pattern-Oriented_Software_Architecture",
    summary:
      "Seventeen patterns for service access, event handling, synchronization, and concurrency.",
  },
  {
    slug: "posa3",
    name: "POSA Volume 3: Resource Management",
    shortName: "POSA Volume 3",
    year: 2004,
    authors: "Kircher, Jain",
    url: "https://en.wikipedia.org/wiki/Pattern-Oriented_Software_Architecture",
    summary:
      "Ten patterns covering resource acquisition, lifecycle, and release.",
  },
  {
    slug: "poeaa",
    name: "Patterns of Enterprise Application Architecture",
    shortName: "PoEAA",
    year: 2002,
    authors: "Martin Fowler",
    url: "https://martinfowler.com/books/eaa.html",
    summary:
      "Fifty-one patterns for domain logic, object-relational mapping, web presentation, distribution, concurrency, and session state.",
  },
  {
    slug: "j2ee",
    name: "Core J2EE Patterns",
    year: 2001,
    authors: "Alur, Crupi, Malks",
    url: "https://en.wikipedia.org/wiki/Core_J2EE_Patterns",
    summary:
      "Twenty-one patterns for presentation, business, and integration tiers of enterprise Java applications.",
  },
  {
    slug: "eip",
    name: "Enterprise Integration Patterns",
    year: 2003,
    authors: "Hohpe, Woolf",
    url: "https://www.enterpriseintegrationpatterns.com/",
    summary:
      "Sixty-five messaging patterns for channels, construction, routing, transformation, endpoints, and system management.",
  },
  {
    slug: "ms-cloud-patterns",
    name: "Cloud Design Patterns (Microsoft patterns & practices)",
    shortName: "Microsoft Cloud Design Patterns",
    year: 2014,
    authors: "Homer, Sharp, Brader, Narumoto, Swanson",
    url: "https://learn.microsoft.com/en-us/previous-versions/msp-n-p/dn568099(v=pandp.10)",
    summary:
      "Twenty-four cloud patterns from the 2014 Microsoft guide, covering availability, data, messaging, resiliency, and management.",
  },
  {
    slug: "azure",
    name: "Azure Architecture Center: Cloud Design Patterns",
    shortName: "Azure Cloud Design Patterns",
    year: 2026,
    authors: "Microsoft Azure Architecture Center",
    url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/#pattern-catalog",
    summary:
      "The current Azure catalog of technology-agnostic cloud patterns, organized around Well-Architected Framework pillars.",
  },
  {
    slug: "aws-cloud-patterns",
    name: "AWS Prescriptive Guidance: Cloud Design Patterns",
    shortName: "AWS Cloud Design Patterns",
    year: 2026,
    authors: "Anitha Deenadayalan, Amazon Web Services",
    url: "https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/introduction.html",
    summary:
      "AWS modernization patterns for microservices, including API routing, saga variants, retry with backoff, and transactional outbox.",
  },
  {
    slug: "medium-cloud",
    name: "Cloud Design Patterns: An Overview (Medium)",
    shortName: "Medium Cloud Design Patterns",
    year: 2024,
    authors: "Abhinav Vinci",
    url: "https://medium.com/@vinciabhinav7/cloud-design-patterns-an-overview-part-1-41a0c3edc227",
    summary:
      "A practitioner overview grouping cloud patterns into architecture, storage, compute, and resiliency.",
  },
  {
    slug: "ddd",
    name: "Domain-Driven Design",
    year: 2003,
    authors: "Eric Evans",
    url: "https://www.domainlanguage.com/ddd/",
    summary:
      "Tactical building blocks and strategic patterns for modeling a domain and mapping contexts.",
  },
  {
    slug: "grasp",
    name: "GRASP",
    year: 1997,
    authors: "Craig Larman",
    url: "https://en.wikipedia.org/wiki/Applying_UML_and_Patterns",
    summary:
      "Nine responsibility-assignment patterns for object-oriented design.",
  },
  {
    slug: "architecture-styles",
    name: "Architecture styles and patterns",
    year: 2020,
    authors: "Wikipedia; Richards and Ford",
    url: "https://en.wikipedia.org/wiki/List_of_software_architecture_styles_and_patterns",
    summary:
      "Named architecture styles and system-level patterns such as microservices, hexagonal architecture, and circuit breaker.",
  },
  {
    slug: "wikipedia-eav",
    name: "Wikipedia: Entity–attribute–value model",
    shortName: "Wikipedia Entity-Attribute-Value",
    year: 2006,
    authors: "Wikipedia contributors",
    url: "https://en.wikipedia.org/wiki/Entity%E2%80%93attribute%E2%80%93value_model",
    summary:
      "A public description of the entity–attribute–value data model for sparse or user-defined attributes.",
  },
  {
    slug: "adr",
    name: "Action Domain Responder",
    year: 2014,
    authors: "Paul M. Jones",
    url: "https://pmjones.io/adr/",
    summary:
      "A web-specific alternative to Model 2 MVC that splits one HTTP interaction into Action, Domain, and Responder.",
  },
  {
    slug: "fowler-di",
    name: "Inversion of Control Containers and the Dependency Injection pattern",
    shortName: "Fowler Dependency Injection",
    year: 2004,
    authors: "Martin Fowler",
    url: "https://martinfowler.com/articles/injection.html",
    summary:
      "The article that named Dependency Injection and distinguished it from Service Locator.",
  },
  {
    slug: "sbpp",
    name: "Smalltalk Best Practice Patterns",
    year: 1997,
    authors: "Kent Beck",
    url: "https://en.wikipedia.org/wiki/Kent_Beck",
    summary:
      "Kent Beck's catalog of Smalltalk coding patterns, including lazy initialization.",
  },
  {
    slug: "odocherty",
    name: "Object-Oriented Analysis and Design: Understanding System Development with UML 2.0",
    shortName: "O'Docherty OOAD",
    year: 2005,
    authors: "Mike O'Docherty",
    url: "https://catdir.loc.gov/catdir/toc/ecip058/2005004182.html",
    summary:
      "A UML textbook whose pattern chapter includes an early catalog treatment of Multiton.",
  },
  {
    slug: "cpp-evolution",
    name: "The Design and Evolution of C++",
    year: 1994,
    authors: "Bjarne Stroustrup",
    url: "https://en.wikipedia.org/wiki/The_Design_and_Evolution_of_C%2B%2B",
    summary:
      "Stroustrup's account of C++, including resource acquisition tied to object lifetime.",
  },
  {
    slug: "lieberman-delegation",
    name: "Using Prototypical Objects to Implement Shared Behavior in Object-Oriented Systems",
    shortName: "Lieberman Delegation",
    year: 1986,
    authors: "Henry Lieberman",
    url: "https://dl.acm.org/doi/10.1145/960112.28718",
    summary:
      "The OOPSLA paper that described delegation as sharing behavior through prototypes.",
  },
  {
    slug: "plopd3",
    name: "Pattern Languages of Program Design 3",
    shortName: "PLoPD 3",
    year: 1998,
    authors: "Martin, Riehle, Buschmann",
    url: "https://www.hillside.net/plop/plop97/Proceedings/",
    summary:
      "The third PLoPD volume, including Extension Object and Null Object.",
  },
  {
    slug: "patterns-in-java",
    name: "Patterns in Java, Volume 1",
    year: 1998,
    authors: "Mark Grand",
    url: "https://en.wikipedia.org/wiki/Mark_Grand",
    summary:
      "Grand's Java catalog covering Marker Interface, Private Class Data, Servant, and Thread Pool.",
  },
  {
    slug: "twin-paper",
    name: "Twin – A Design Pattern for Modeling Multiple Inheritance",
    shortName: "Twin",
    year: 1999,
    authors: "Hanspeter Mössenböck",
    url: "https://ssw.jku.at/Research/Papers/Moe99/Paper.pdf",
    summary:
      "The paper that named Twin as a way to model multiple inheritance with paired objects.",
  },
  {
    slug: "fluent-interface",
    name: "FluentInterface",
    year: 2005,
    authors: "Martin Fowler",
    url: "https://martinfowler.com/bliki/FluentInterface.html",
    summary:
      "Fowler's note on APIs whose method calls chain and read as a small language.",
  },
  {
    slug: "specifications",
    name: "Specifications",
    year: 1997,
    authors: "Evans, Fowler",
    url: "https://martinfowler.com/apsupp/spec.pdf",
    summary:
      "The paper that treated business rules as combinable specification objects.",
  },
  {
    slug: "naked-objects",
    name: "Naked Objects",
    year: 2002,
    authors: "Pawson, Matthews",
    url: "https://en.wikipedia.org/wiki/Naked_objects",
    summary:
      "The book that argued for exposing domain objects directly as the user interface.",
  },
  {
    slug: "cpj",
    name: "Concurrent Programming in Java: Design Principles and Patterns",
    shortName: "Concurrent Programming in Java",
    year: 1997,
    authors: "Doug Lea",
    url: "https://gee.cs.oswego.edu/dl/cpj/",
    summary:
      "Lea's Java concurrency catalog, including Balking, Guarded Suspension, and Scheduler.",
  },
  {
    slug: "ms-eap",
    name: "Event-based Asynchronous Pattern Overview",
    shortName: "Event-based Asynchronous Pattern",
    year: 2005,
    authors: "Microsoft",
    url: "https://learn.microsoft.com/en-us/dotnet/standard/asynchronous-programming-patterns/event-based-asynchronous-pattern-overview",
    summary:
      "Microsoft's description of reporting asynchronous completion through events.",
  },
  {
    slug: "join-calculus",
    name: "The Join Calculus: A Language for Distributed Mobile Programming",
    shortName: "Join Calculus",
    year: 1996,
    authors: "Fournet, Gonthier",
    url: "https://www.microsoft.com/en-us/research/publication/join-calculus-language-distributed-mobile-programming/",
    summary:
      "The paper that coordinated concurrent work by joining messages that arrive together.",
  },
  {
    slug: "dijkstra-lock",
    name: "Solution of a Problem in Concurrent Programming Control",
    shortName: "Dijkstra mutual exclusion",
    year: 1965,
    authors: "Edsger W. Dijkstra",
    url: "https://dl.acm.org/doi/10.1145/365559.365617",
    summary:
      "Dijkstra's paper on giving one process exclusive access while others wait.",
  },
  {
    slug: "readers-writers",
    name: "Concurrent Control with Readers and Writers",
    year: 1971,
    authors: "Courtois, Heymans, Parnas",
    url: "https://dl.acm.org/doi/10.1145/362759.362813",
    summary:
      "The paper that distinguished shared reader access from exclusive writer access.",
  },
  {
    slug: "multilisp",
    name: "Multilisp: A Language for Concurrent Symbolic Computation",
    shortName: "Multilisp",
    year: 1985,
    authors: "Robert H. Halstead",
    url: "https://doi.org/10.1145/4472.4478",
    summary:
      "The Multilisp paper that introduced futures as placeholders for later results.",
  },
  {
    slug: "potel-mvp",
    name: "MVP: Model-View-Presenter. The Taligent Programming Model for C++ and Java",
    shortName: "Taligent MVP",
    year: 1996,
    authors: "Mike Potel",
    url: "https://wildcrest.com/Potel/Portfolio/mvp.pdf",
    summary:
      "Potel's Taligent paper describing Model-View-Presenter with a passive view.",
  },
  {
    slug: "gossman-mvvm",
    name: "Introduction to Model/View/ViewModel pattern for building WPF apps",
    shortName: "Gossman MVVM",
    year: 2005,
    authors: "John Gossman",
    url: "https://learn.microsoft.com/en-us/archive/blogs/johngossman/introduction-to-modelviewviewmodel-pattern-for-building-wpf-apps",
    summary:
      "Gossman's note introducing Model-View-ViewModel for WPF applications.",
  },
];

function p(name, category, summary, catalogs, extra = {}) {
  const slug =
    extra.slug ||
    name
      .toLowerCase()
      .replace(/['’]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  const categories = extra.categories || (Array.isArray(category) ? category : [category]);
  return {
    slug,
    name,
    category: categories[0],
    categories,
    summary,
    catalogs,
    aliases: extra.aliases || [],
    related: extra.related || [],
    source: extra.source || catalogs[0],
    status: "cataloged",
  };
}

export const patterns = [
  // --- GoF creational ---
  p("Abstract Factory", "creational", "Create families of related objects without naming their concrete classes.", ["gof", "wikipedia"], { related: ["factory-method", "builder"], categories: ["creational"] }),
  p("Builder", "creational", "Construct a complex object step by step, separating construction from representation.", ["gof", "wikipedia"], { related: ["abstract-factory", "fluent-interface"], categories: ["creational"] }),
  p("Factory Method", "creational", "Define a creation interface and let subclasses choose the concrete class to instantiate.", ["gof", "wikipedia"], { related: ["abstract-factory", "template-method"], categories: ["creational"] }),
  p("Prototype", "creational", "Create new objects by copying a prototypical instance.", ["gof", "wikipedia"], { related: ["factory-method"], categories: ["creational"] }),
  p("Singleton", "creational", "Ensure a class has one instance and provide a well-known access point to it.", ["gof", "wikipedia"], { related: ["multiton", "registry"], categories: ["creational"] }),

  // --- Wikipedia / later creational ---
  p("Dependency Injection", "creational", "Supply an object with its collaborators from the outside instead of constructing them internally.", ["wikipedia", "fowler-di"], { related: ["plugin", "service-locator"], categories: ["creational"] }),
  p("Lazy Initialization", "creational", "Delay creating an object or computing a value until it is first needed.", ["wikipedia", "sbpp"], { related: ["lazy-load", "lazy-acquisition", "proxy"], categories: ["creational"] }),
  p("Multiton", "creational", "Keep a named set of instances and provide access to each by key.", ["wikipedia", "odocherty"], { related: ["singleton", "registry"], categories: ["creational"] }),
  p("Object Pool", "resource-management", "Reuse a set of expensive objects instead of creating and destroying them on demand.", ["wikipedia", "posa3"], { aliases: ["Pooling"], related: ["thread-pool", "caching"], categories: ["resource-management"] }),
  p("RAII", "resource-management", "Tie a resource's lifetime to an object's lifetime so acquisition and release stay paired.", ["wikipedia", "cpp-evolution"], { aliases: ["Resource Acquisition Is Initialization"], related: ["scoped-locking"], categories: ["resource-management"] }),

  // --- GoF structural ---
  p("Adapter", "structural", "Convert one interface into another that clients already expect.", ["gof", "wikipedia"], { aliases: ["Wrapper", "Translator"], related: ["facade", "bridge", "anti-corruption-layer"], categories: ["structural"] }),
  p("Bridge", "structural", "Split an abstraction from its implementation so each can vary independently.", ["gof", "wikipedia"], { related: ["adapter", "strategy"], categories: ["structural"] }),
  p("Composite", "structural", "Treat individual objects and compositions of objects through the same interface.", ["gof", "wikipedia"], { related: ["decorator", "composite-view"], categories: ["structural"] }),
  p("Decorator", "structural", "Attach extra responsibilities to an object at runtime while keeping its interface.", ["gof", "wikipedia"], { related: ["composite", "proxy"], categories: ["structural"] }),
  p("Facade", "structural", "Offer a simple, unified interface to a larger subsystem.", ["gof", "wikipedia"], { related: ["adapter", "session-facade", "remote-facade"], categories: ["structural"] }),
  p("Flyweight", "structural", "Share common state so a large number of similar objects stay cheap.", ["gof", "wikipedia"], { related: ["object-pool"], categories: ["structural"] }),
  p("Proxy", "structural", "Stand in for another object to control access, defer work, or hide location.", ["gof", "wikipedia", "posa1"], { related: ["decorator", "adapter"], categories: ["structural"] }),

  // --- Wikipedia / later structural ---
  p("Delegation", "structural", "Extend behavior by forwarding work to a composed object instead of subclassing.", ["wikipedia", "lieberman-delegation"], { related: ["decorator", "strategy"], categories: ["structural"] }),
  p("Extension Object", "structural", "Add optional interfaces to an object without changing its core type.", ["wikipedia", "plopd3"], { related: ["extension-interface", "visitor"], categories: ["structural"] }),
  p("Marker Interface", "structural", "Use an empty interface to attach metadata or a role to a class.", ["wikipedia", "patterns-in-java"], { aliases: ["Marker"], categories: ["structural"], related: ["adapter", "plugin"] }),
  p("Module", "structural", "Group related classes and operations into one named unit with a clear boundary.", ["wikipedia", "ddd"], { related: ["facade"], categories: ["structural"] }),
  p("Twin", "structural", "Model multiple inheritance by pairing two cooperating objects in a language that lacks it.", ["wikipedia", "twin-paper"], { categories: ["structural"], related: ["bridge", "delegation"] }),
  p("Private Class Data", "structural", "Restrict write access to an object's attributes by exposing them through a separate data holder.", ["wikipedia", "patterns-in-java"], { categories: ["structural"], related: ["memento", "value-object"] }),

  // --- GoF behavioral ---
  p("Chain of Responsibility", "behavioral", "Pass a request along a chain of handlers until one of them handles it.", ["gof", "wikipedia"], { related: ["command", "interceptor"], categories: ["behavioral"] }),
  p("Command", "behavioral", "Encapsulate a request as an object so it can be queued, logged, or undone.", ["gof", "wikipedia"], { related: ["command-processor", "memento"], categories: ["behavioral"] }),
  p("Interpreter", "behavioral", "Represent a grammar and evaluate sentences written in that language.", ["gof", "wikipedia"], { related: ["composite", "visitor"], categories: ["behavioral"] }),
  p("Iterator", "behavioral", "Walk through a collection without exposing how the collection is stored.", ["gof", "wikipedia"], { related: ["composite"], categories: ["behavioral"] }),
  p("Mediator", "behavioral", "Centralize communication so colleagues do not refer to each other directly.", ["gof", "wikipedia"], { related: ["observer", "facade"], categories: ["behavioral"] }),
  p("Memento", "behavioral", "Capture an object's state so it can be restored later without breaking encapsulation.", ["gof", "wikipedia"], { related: ["command"], categories: ["behavioral"] }),
  p("Observer", "behavioral", "Notify dependents automatically when a subject changes.", ["gof", "wikipedia"], { related: ["publisher-subscriber", "mediator"], categories: ["behavioral"] }),
  p("State", "behavioral", "Let an object change its behavior when its internal state changes.", ["gof", "wikipedia"], { related: ["strategy"], categories: ["behavioral"] }),
  p("Strategy", "behavioral", "Encapsulate a family of algorithms and make them interchangeable.", ["gof", "wikipedia"], { related: ["state", "bridge"], categories: ["behavioral"] }),
  p("Template Method", "behavioral", "Define an algorithm skeleton and let subclasses fill in selected steps.", ["gof", "wikipedia"], { related: ["strategy", "factory-method"], categories: ["behavioral"] }),
  p("Visitor", "behavioral", "Add operations to an object structure without changing the classes of the elements.", ["gof", "wikipedia"], { related: ["composite", "iterator"], categories: ["behavioral"] }),

  // --- Wikipedia / later behavioral ---
  p("Blackboard", "architectural", "Let independent specialists contribute knowledge to a shared store until a solution emerges.", ["wikipedia", "posa1"], { related: ["observer"], categories: ["architectural"] }),
  p("Fluent Interface", "behavioral", "Design an API so method calls chain and read as a small language.", ["wikipedia", "fluent-interface"], { related: ["builder"], categories: ["behavioral"] }),
  p("Null Object", "behavioral", "Provide a do-nothing object so callers can avoid null checks.", ["wikipedia", "plopd3"], { related: ["special-case"], categories: ["behavioral"] }),
  p("Servant", "behavioral", "Put shared behavior in a helper that operates on a group of classes.", ["wikipedia", "patterns-in-java"], { categories: ["behavioral"], related: ["visitor", "command"] }),
  p("Specification", "behavioral", "Express business rules as combinable boolean objects.", ["wikipedia", "specifications"], { related: ["strategy"], categories: ["behavioral"] }),
  p("Naked Objects", "architectural", "Expose domain objects directly as the user interface, with behavior on the objects themselves.", ["wikipedia", "naked-objects"], { categories: ["architectural"], related: ["domain-model", "model-view-controller"] }),

  // --- Concurrency ---
  p("Active Object", "concurrency", "Decouple method invocation from execution by running the object on its own thread.", ["wikipedia", "posa2"], { related: ["command", "future"], categories: ["concurrency"] }),
  p("Balking", "concurrency", "Skip an action when the object is not in a state that can accept it.", ["wikipedia", "cpj"], { related: ["guarded-suspension"], categories: ["concurrency"] }),
  p("Binding Properties", "concurrency", "Keep properties on different objects synchronized through coordinated observers.", ["wikipedia"], { related: ["observer"], categories: ["concurrency"] }),
  p("Double-Checked Locking", "concurrency", "Avoid locking on the common path by checking a condition before and after acquiring the lock.", ["wikipedia", "posa2"], { related: ["singleton"], categories: ["concurrency"] }),
  p("Event-Based Asynchronous", "concurrency", "Report completion of asynchronous work through events rather than blocking waits.", ["wikipedia", "ms-eap"], { categories: ["concurrency"], related: ["future", "observer"] }),
  p("Guarded Suspension", "concurrency", "Wait until both a lock and a precondition are available before proceeding.", ["wikipedia", "cpj"], { related: ["balking", "monitor-object"], categories: ["concurrency"] }),
  p("Join", "concurrency", "Coordinate concurrent work by waiting for a set of messages or tasks to arrive together.", ["wikipedia", "join-calculus"], { categories: ["concurrency"], related: ["future", "active-object"] }),
  p("Lock", "concurrency", "Give one thread exclusive access to a resource while others wait.", ["wikipedia", "dijkstra-lock"], { related: ["read-write-lock", "monitor-object"], categories: ["concurrency"] }),
  p("Monitor Object", "concurrency", "Allow only one thread at a time to execute an object's synchronized methods.", ["wikipedia", "posa2"], { related: ["lock"], categories: ["concurrency"] }),
  p("Reactor", "concurrency", "Demultiplex incoming events and dispatch them to the handlers that registered for them.", ["wikipedia", "posa2"], { related: ["proactor", "observer"], categories: ["concurrency"] }),
  p("Proactor", "concurrency", "Complete asynchronous operations first, then dispatch the finished results to handlers.", ["posa2"], { related: ["reactor"], categories: ["concurrency"] }),
  p("Read-Write Lock", "concurrency", "Allow many concurrent readers, but give writers exclusive access.", ["wikipedia", "readers-writers"], { related: ["lock"], categories: ["concurrency"] }),
  p("Scheduler", "concurrency", "Control explicitly when threads may run a piece of work.", ["wikipedia", "cpj"], { related: ["active-object"], categories: ["concurrency"] }),
  p("Thread Pool", "concurrency", "Keep a set of worker threads that pull tasks from a queue.", ["wikipedia", "patterns-in-java"], { related: ["object-pool", "half-sync-half-async"], categories: ["concurrency"] }),
  p("Thread-Specific Storage", "concurrency", "Give each thread its own copy of otherwise global data.", ["wikipedia", "posa2"], { categories: ["concurrency"], related: ["thread-pool", "singleton"] }),
  p("Scoped Locking", "concurrency", "Acquire a lock on scope entry and release it automatically on scope exit.", ["posa2"], { related: ["raii", "strategized-locking"], categories: ["concurrency"] }),
  p("Strategized Locking", "concurrency", "Parameterize a component with the locking strategy it should use.", ["posa2"], { related: ["strategy", "scoped-locking"], categories: ["concurrency"] }),
  p("Thread-Safe Interface", "concurrency", "Have public methods lock, then call unlocked implementation methods to avoid self-deadlock.", ["posa2"], { related: ["monitor-object"], categories: ["concurrency"] }),
  p("Half-Sync/Half-Async", "concurrency", "Split a system into synchronous and asynchronous layers joined by a queue.", ["posa2"], { related: ["thread-pool", "active-object"], categories: ["concurrency"] }),
  p("Leader/Followers", "concurrency", "Let a pool of threads take turns waiting for events and promoting a new leader.", ["posa2"], { related: ["reactor", "thread-pool"], categories: ["concurrency"] }),
  p("Asynchronous Completion Token", "concurrency", "Carry the state needed to finish an asynchronous operation when it later completes.", ["posa2"], { related: ["proactor"], categories: ["concurrency"] }),
  p("Acceptor-Connector", "concurrency", "Separate connection setup from the service that runs after a connection is established.", ["posa2"], { related: ["reactor"], categories: ["concurrency"] }),
  p("Wrapper Facade", "structural", "Wrap low-level functions and data in a concise, type-safe object interface.", ["posa2"], { related: ["facade", "adapter"], categories: ["structural"] }),
  p("Component Configurator", "architectural", "Link and unlink component implementations at runtime without rewriting the application.", ["posa2"], { related: ["plugin"], categories: ["architectural"] }),
  p("Interceptor", "behavioral", "Insert services transparently into a framework's request path.", ["posa2", "j2ee"], { aliases: ["Intercepting Filter"], related: ["decorator", "chain-of-responsibility"], categories: ["behavioral"] }),
  p("Extension Interface", "structural", "Export multiple interfaces from a component so it can grow without breaking clients.", ["posa2"], { related: ["extension-object"], categories: ["structural"] }),
  p("Future", "concurrency", "Return a placeholder for a result that will be available later.", ["wikipedia", "multilisp"], { related: ["active-object"], categories: ["concurrency"] }),

  // --- POSA1 architectural / design ---
  p("Layers", "architectural", "Organize a system into levels of abstraction, each using the services of the level below.", ["posa1", "architecture-styles", "ddd"], { related: ["hexagonal-architecture", "layered-architecture"], categories: ["architectural"] }),
  p("Pipes and Filters", ["architectural", "cloud"], "Process a stream of data through independent filters connected by pipes.", ["posa1", "eip", "azure", "architecture-styles", "ms-cloud-patterns"], { related: ["message-router"], categories: ["architectural", "cloud"] }),
  p("Broker", "architectural", "Coordinate remote service invocation so distributed components stay decoupled.", ["posa1"], { related: ["message-broker", "client-dispatcher-server"], categories: ["architectural"] }),
  p("Model-View-Controller", "architectural", "Separate domain state, presentation, and input handling in an interactive application.", ["posa1", "poeaa", "architecture-styles"], { aliases: ["MVC"], related: ["model-view-presenter", "model-view-viewmodel", "presentation-abstraction-control"], categories: ["architectural"] }),
  p("Presentation-Abstraction-Control", "architectural", "Structure an interactive system as a hierarchy of agents, each with presentation, abstraction, and control.", ["posa1"], { related: ["model-view-controller"], categories: ["architectural"] }),
  p("Microkernel", "architectural", "Keep a minimal core and plug extended or customer-specific services into it.", ["posa1", "architecture-styles"], { related: ["plugin", "layers"], categories: ["architectural"] }),
  p("Reflection", "architectural", "Split a system into a base level and a meta level that can inspect and change the base.", ["posa1"], { categories: ["architectural"], related: ["layers", "microkernel"] }),
  p("Whole-Part", "structural", "Aggregate parts into a whole that presents one interface and hides the parts.", ["posa1"], { related: ["composite", "facade"], categories: ["structural"] }),
  p("Master-Slave", "behavioral", "Have a master split work among identical slaves and combine their results.", ["posa1"], { related: ["leader-followers"], categories: ["behavioral"] }),
  p("Command Processor", "behavioral", "Manage command objects, including scheduling and undo.", ["posa1"], { related: ["command", "memento"], categories: ["behavioral"] }),
  p("View Handler", "behavioral", "Open, coordinate, and dispose of the views a system presents.", ["posa1"], { related: ["model-view-controller"], categories: ["behavioral"] }),
  p("Forwarder-Receiver", "integration", "Decouple peers from the details of sending and receiving messages.", ["posa1"], { related: ["broker"], categories: ["integration"] }),
  p("Client-Dispatcher-Server", "distributed", "Use a dispatcher to locate servers and hide connection setup from clients.", ["posa1"], { related: ["broker"], categories: ["distributed"] }),
  p("Publisher-Subscriber", ["integration", "cloud"], "Propagate state changes from one publisher to any number of subscribers.", ["posa1", "azure", "architecture-styles", "aws-cloud-patterns"], { related: ["observer", "publish-subscribe-channel"], categories: ["integration", "cloud"] }),
  p("Counted Pointer", "resource-management", "Share a dynamically allocated object through handles that maintain a reference count.", ["posa1"], { related: ["proxy"], categories: ["resource-management"] }),

  // --- Architecture styles ---
  p("Hexagonal Architecture", ["architectural", "cloud"], "Put the domain at the center and attach UI, storage, and other adapters through ports.", ["architecture-styles", "aws-cloud-patterns"], { aliases: ["Ports and Adapters"], related: ["layers", "anti-corruption-layer"], categories: ["architectural", "cloud"] }),
  p("Microservices", ["architectural", "cloud"], "Decompose a system into independently deployable services organized around business capabilities.", ["architecture-styles", "medium-cloud"], { related: ["service-oriented-architecture", "api-gateway"], categories: ["architectural", "cloud"] }),
  p("Modular Monolith", "architectural", "Keep one deployable unit while enforcing module boundaries inside it.", ["architecture-styles"], { related: ["microservices", "layers"], categories: ["architectural"] }),
  p("Service-Oriented Architecture", "architectural", "Expose reusable business capabilities as services with explicit contracts.", ["architecture-styles"], { related: ["microservices"], categories: ["architectural"] }),
  p("Service-Based Architecture", "architectural", "Split a system into a handful of coarse-grained domain services, often sharing a database.", ["architecture-styles"], { related: ["microservices"], categories: ["architectural"] }),
  p("Space-Based Architecture", "architectural", "Remove the central database bottleneck by keeping processing and data together in memory grids.", ["architecture-styles"], { categories: ["architectural"], related: ["blackboard", "event-driven-architecture"] }),
  p("Event-Driven Architecture", "architectural", "Have components communicate by producing and reacting to events.", ["architecture-styles"], { related: ["publisher-subscriber", "event-sourcing"], categories: ["architectural"] }),
  p("Client-Server", "architectural", "Split requesters and providers so clients ask servers for services.", ["architecture-styles"], { categories: ["architectural"], related: ["broker", "peer-to-peer"] }),
  p("Peer-to-Peer", "architectural", "Let nodes act as both clients and servers without a central coordinator.", ["architecture-styles"], { related: ["forwarder-receiver"], categories: ["architectural"] }),
  p("Model-View-Presenter", "architectural", "Keep a passive view and put presentation logic in a presenter.", ["wikipedia", "potel-mvp"], { related: ["model-view-controller"], categories: ["architectural"] }),
  p("Model-View-ViewModel", "architectural", "Bind a view to a view-model that exposes presentation state and commands.", ["wikipedia", "gossman-mvvm"], { related: ["model-view-controller"], categories: ["architectural"] }),

  // --- PoEAA domain logic ---
  p("Transaction Script", "enterprise", "Organize business logic as procedures, one per request from the presentation.", ["poeaa"], { related: ["domain-model", "table-module"], categories: ["enterprise"] }),
  p("Domain Model", "enterprise", "Represent the domain as objects that combine behavior and data.", ["poeaa", "ddd"], { related: ["transaction-script", "service-layer"], categories: ["enterprise"] }),
  p("Table Module", "enterprise", "Handle business logic for all rows of a table or view in one instance.", ["poeaa"], { related: ["transaction-script", "domain-model"], categories: ["enterprise"] }),
  p("Service Layer", "enterprise", "Define the application's boundary as a set of operations that coordinate a response.", ["poeaa", "j2ee"], { aliases: ["Application Service"], related: ["domain-model", "remote-facade"], categories: ["enterprise"] }),

  // --- PoEAA data source ---
  p("Table Data Gateway", "enterprise", "Use one object as the gateway to all rows of a database table.", ["poeaa"], { related: ["row-data-gateway", "data-mapper"], categories: ["enterprise"] }),
  p("Row Data Gateway", "enterprise", "Use one object as the gateway to a single record.", ["poeaa"], { related: ["active-record"], categories: ["enterprise"] }),
  p("Active Record", "enterprise", "Wrap a database row in an object that carries both data and domain logic.", ["poeaa"], { related: ["data-mapper", "row-data-gateway"], categories: ["enterprise"] }),
  p("Data Mapper", "enterprise", "Move data between objects and a database while keeping each independent of the other.", ["poeaa", "j2ee"], { aliases: ["Data Access Object"], related: ["active-record", "repository"], categories: ["enterprise"] }),

  // --- PoEAA ORM ---
  p("Unit of Work", "enterprise", "Track objects changed in a business transaction and write them out together.", ["poeaa"], { related: ["identity-map", "data-mapper"], categories: ["enterprise"] }),
  p("Identity Map", "enterprise", "Load each object once and look it up from a map on later references.", ["poeaa"], { related: ["identity-field"], categories: ["enterprise"] }),
  p("Lazy Load", "enterprise", "Return an object that does not yet hold all its data, and fetch the rest when needed.", ["poeaa"], { related: ["lazy-initialization", "proxy"], categories: ["enterprise"] }),
  p("Identity Field", "enterprise", "Store a database identity on an object so memory and row stay matched.", ["poeaa"], { related: ["identity-map"], categories: ["enterprise"] }),
  p("Foreign Key Mapping", "enterprise", "Map an object association to a foreign key between tables.", ["poeaa"], { related: ["association-table-mapping"], categories: ["enterprise"] }),
  p("Association Table Mapping", "enterprise", "Store a many-to-many association as a table of foreign keys.", ["poeaa"], { related: ["foreign-key-mapping"], categories: ["enterprise"] }),
  p("Dependent Mapping", "enterprise", "Let one class perform the database mapping for a child class.", ["poeaa"], { categories: ["enterprise"], related: ["foreign-key-mapping", "aggregate"] }),
  p("Embedded Value", "enterprise", "Map a value object onto columns of its owner's table.", ["poeaa"], { related: ["value-object"], categories: ["enterprise"] }),
  p("Serialized LOB", "enterprise", "Save a graph of objects by serializing it into one large database field.", ["poeaa"], { related: ["entity-attribute-value"], categories: ["enterprise"] }),
  p("Single Table Inheritance", "enterprise", "Store an inheritance hierarchy in one table with columns for every subclass field.", ["poeaa"], { related: ["class-table-inheritance", "concrete-table-inheritance", "entity-attribute-value"], categories: ["enterprise"] }),
  p("Class Table Inheritance", "enterprise", "Store an inheritance hierarchy with one table per class.", ["poeaa"], { related: ["single-table-inheritance"], categories: ["enterprise"] }),
  p("Concrete Table Inheritance", "enterprise", "Store an inheritance hierarchy with one table per concrete class.", ["poeaa"], { related: ["single-table-inheritance"], categories: ["enterprise"] }),
  p("Inheritance Mappers", "enterprise", "Organize mappers that persist an inheritance hierarchy.", ["poeaa"], { related: ["single-table-inheritance"], categories: ["enterprise"] }),
  p("Metadata Mapping", "enterprise", "Hold object-relational mapping details in metadata rather than code.", ["poeaa"], { related: ["entity-attribute-value"], categories: ["enterprise"] }),
  p("Query Object", "enterprise", "Represent a database query as an object.", ["poeaa"], { related: ["repository"], categories: ["enterprise"] }),
  p("Repository", "enterprise", "Mediate between the domain and mapping layers with a collection-like interface.", ["poeaa", "ddd"], { related: ["data-mapper", "query-object"], categories: ["enterprise"] }),

  // --- PoEAA web ---
  p("Page Controller", "enterprise", "Handle a request for one page or action with a dedicated controller.", ["poeaa"], { related: ["front-controller"], categories: ["enterprise"] }),
  p("Front Controller", "enterprise", "Send all requests through one handler that coordinates the response.", ["poeaa", "j2ee", "wikipedia"], { related: ["page-controller", "application-controller"], categories: ["enterprise"] }),
  p("Template View", "enterprise", "Render HTML by embedding markers in a page template.", ["poeaa"], { related: ["transform-view"], categories: ["enterprise"] }),
  p("Transform View", "enterprise", "Transform domain data element by element into HTML.", ["poeaa"], { related: ["template-view"], categories: ["enterprise"] }),
  p("Two Step View", "enterprise", "Turn domain data into a logical page first, then render that page as HTML.", ["poeaa"], { related: ["template-view"], categories: ["enterprise"] }),
  p("Application Controller", "enterprise", "Centralize screen navigation and the flow of an application.", ["poeaa", "j2ee"], { related: ["front-controller"], categories: ["enterprise"] }),
  p("View Helper", "enterprise", "Keep formatting and presentation helpers out of the view's core markup.", ["j2ee"], { related: ["template-view"], categories: ["enterprise"] }),
  p("Composite View", "enterprise", "Build a page from smaller view fragments.", ["j2ee"], { related: ["composite"], categories: ["enterprise"] }),
  p("Context Object", "enterprise", "Carry request or protocol state in a form the rest of the application can use without depending on the container.", ["j2ee"], { categories: ["enterprise"], related: ["data-transfer-object", "interceptor"] }),

  // --- PoEAA distribution / concurrency / session / base ---
  p("Remote Facade", "distributed", "Offer a coarse-grained facade over fine-grained objects to cut network chatter.", ["poeaa"], { related: ["facade", "data-transfer-object"], categories: ["distributed"] }),
  p("Data Transfer Object", "distributed", "Carry a bundle of data between processes in one call.", ["poeaa", "j2ee"], { aliases: ["Transfer Object"], related: ["remote-facade"], categories: ["distributed"] }),
  p("Optimistic Offline Lock", "concurrency", "Detect conflicting business transactions and roll back the loser.", ["poeaa"], { related: ["pessimistic-offline-lock"], categories: ["concurrency"] }),
  p("Pessimistic Offline Lock", "concurrency", "Allow only one business transaction at a time to work with a piece of data.", ["poeaa"], { related: ["optimistic-offline-lock"], categories: ["concurrency"] }),
  p("Coarse-Grained Lock", "concurrency", "Lock a set of related objects with a single lock.", ["poeaa"], { related: ["pessimistic-offline-lock"], categories: ["concurrency"] }),
  p("Implicit Lock", "concurrency", "Let framework or supertype code acquire offline locks on behalf of application code.", ["poeaa"], { categories: ["concurrency"], related: ["optimistic-offline-lock", "pessimistic-offline-lock"] }),
  p("Client Session State", "enterprise", "Store session state on the client.", ["poeaa"], { related: ["server-session-state"], categories: ["enterprise"] }),
  p("Server Session State", "enterprise", "Keep session state on the server in serialized form.", ["poeaa"], { related: ["database-session-state"], categories: ["enterprise"] }),
  p("Database Session State", "enterprise", "Store session data as committed data in the database.", ["poeaa"], { categories: ["enterprise"] }),
  p("Gateway", "enterprise", "Encapsulate access to an external system or resource.", ["poeaa"], { related: ["adapter", "data-mapper"], categories: ["enterprise"] }),
  p("Service Stub", "enterprise", "Replace a problematic service with a stub during testing.", ["poeaa"], { categories: ["enterprise"], related: ["gateway", "repository"] }),
  p("Record Set", "enterprise", "Represent tabular data in memory.", ["poeaa"], { categories: ["enterprise"], related: ["table-data-gateway", "data-transfer-object"] }),
  p("Mapper", "enterprise", "Set up communication between two independent objects.", ["poeaa"], { related: ["data-mapper"], categories: ["enterprise"] }),
  p("Layer Supertype", "enterprise", "Give every type in a layer a common supertype.", ["poeaa"], { related: ["layers"], categories: ["enterprise"] }),
  p("Separated Interface", "enterprise", "Define an interface in a different package from its implementation.", ["poeaa"], { related: ["plugin", "dependency-injection"], categories: ["enterprise"] }),
  p("Registry", "enterprise", "Provide a well-known object that others use to find shared services.", ["poeaa"], { related: ["singleton", "service-locator"], categories: ["enterprise"] }),
  p("Value Object", "domain-modeling", "Model a small object whose equality is based on attributes, not identity.", ["poeaa", "ddd"], { related: ["money", "entity"], categories: ["domain-modeling"] }),
  p("Money", "domain-modeling", "Represent a monetary amount together with its currency.", ["poeaa"], { related: ["value-object"], categories: ["domain-modeling"] }),
  p("Special Case", "behavioral", "Provide a subclass with special behavior for particular cases.", ["poeaa"], { related: ["null-object"], categories: ["behavioral"] }),
  p("Plugin", "enterprise", "Link implementations during configuration rather than compilation.", ["poeaa"], { related: ["separated-interface", "dependency-injection"], categories: ["enterprise"] }),

  // --- J2EE unique ---
  p("Business Delegate", "enterprise", "Give presentation code a local stand-in for remote business services.", ["j2ee"], { related: ["service-locator", "session-facade"], categories: ["enterprise"] }),
  p("Service Locator", "enterprise", "Hide lookup of services and components behind one locator.", ["j2ee"], { related: ["registry", "dependency-injection"], categories: ["enterprise"] }),
  p("Session Facade", "enterprise", "Expose coarse-grained business services and hide the objects behind them.", ["j2ee"], { related: ["facade", "service-layer"], categories: ["enterprise"] }),
  p("Business Object", "enterprise", "Model a domain concept with its data and behavior as a business-tier object.", ["j2ee"], { related: ["domain-model"], categories: ["enterprise"] }),
  p("Composite Entity", "enterprise", "Represent a graph of related persistent objects as one coarse-grained entity.", ["j2ee"], { related: ["aggregate"], categories: ["enterprise"] }),
  p("Transfer Object Assembler", "enterprise", "Build a composite transfer object from several sources.", ["j2ee"], { related: ["data-transfer-object"], categories: ["enterprise"] }),
  p("Value List Handler", "enterprise", "Run a query, cache the results, and let the client page through them.", ["j2ee"], { categories: ["enterprise"], related: ["query-object", "data-transfer-object"] }),
  p("Domain Store", "enterprise", "Persist a domain object model with a separate persistence mechanism.", ["j2ee"], { related: ["data-mapper"], categories: ["enterprise"] }),
  p("Web Service Broker", "integration", "Expose services through XML web services and hide the details of invocation.", ["j2ee"], { related: ["broker"], categories: ["integration"] }),
  p("Dispatcher View", "enterprise", "Let a controller dispatch to a view, with business processing deferred until view rendering.", ["j2ee"], { related: ["service-to-worker"], categories: ["enterprise"] }),
  p("Service to Worker", "enterprise", "Perform business processing first, then dispatch to a view.", ["j2ee"], { related: ["dispatcher-view"], categories: ["enterprise"] }),

  // --- EIP ---
  p("File Transfer", "integration", "Have one application write a file that another application later reads.", ["eip"], { related: ["shared-database", "messaging"], categories: ["integration"] }),
  p("Shared Database", "integration", "Have applications integrate by reading and writing a common database.", ["eip"], { related: ["file-transfer", "messaging"], categories: ["integration"] }),
  p("Remote Procedure Invocation", "integration", "Have one application call a procedure in another application and wait for the result.", ["eip"], { related: ["messaging"], categories: ["integration"] }),
  p("Messaging", "integration", "Have applications communicate by sending messages through a common messaging system.", ["eip"], { related: ["message-channel"], categories: ["integration"] }),
  p("Message", "integration", "Package data as a message that can travel through a messaging system.", ["eip"], { categories: ["integration"], related: ["message-channel", "command-message"] }),
  p("Command Message", "integration", "Send a message whose purpose is to invoke a procedure on the receiver.", ["eip"], { related: ["command"], categories: ["integration"] }),
  p("Document Message", "integration", "Send a message whose purpose is to pass a data document.", ["eip"], { categories: ["integration"], related: ["message", "event-message"] }),
  p("Event Message", "integration", "Send a message that announces that something happened.", ["eip"], { related: ["observer"], categories: ["integration"] }),
  p("Request-Reply", "integration", "Pair a request message with a reply so the sender can receive a result.", ["eip"], { categories: ["integration"] }),
  p("Return Address", "integration", "Tell the receiver where to send the reply.", ["eip"], { related: ["request-reply"], categories: ["integration"] }),
  p("Correlation Identifier", "integration", "Mark a reply with an identifier that matches it to the original request.", ["eip"], { related: ["request-reply"], categories: ["integration"] }),
  p("Message Sequence", "integration", "Split a large payload into a numbered sequence of messages.", ["eip"], { related: ["splitter", "aggregator"], categories: ["integration"] }),
  p("Message Expiration", "integration", "Give a message a lifetime after which it should be discarded.", ["eip"], { categories: ["integration"], related: ["message", "guaranteed-delivery"] }),
  p("Format Indicator", "integration", "Mark a message with the format of its data.", ["eip"], { categories: ["integration"], related: ["message", "canonical-data-model"] }),
  p("Message Channel", "integration", "Connect applications through a virtual pipe that carries messages.", ["eip"], { related: ["point-to-point-channel", "publish-subscribe-channel"], categories: ["integration"] }),
  p("Point-to-Point Channel", "integration", "Deliver each message on a channel to exactly one receiver.", ["eip"], { related: ["publish-subscribe-channel"], categories: ["integration"] }),
  p("Publish-Subscribe Channel", "integration", "Deliver a copy of each message to every interested subscriber.", ["eip"], { related: ["publisher-subscriber"], categories: ["integration"] }),
  p("Datatype Channel", "integration", "Use a separate channel for each data type.", ["eip"], { categories: ["integration"], related: ["message-channel", "publish-subscribe-channel"] }),
  p("Invalid Message Channel", "integration", "Route messages a receiver cannot process onto a dedicated channel.", ["eip"], { related: ["dead-letter-channel"], categories: ["integration"] }),
  p("Dead Letter Channel", "integration", "Move messages that cannot be delivered to a channel for later inspection.", ["eip"], { categories: ["integration"] }),
  p("Guaranteed Delivery", "integration", "Persist messages so they survive a crash of the messaging system.", ["eip"], { categories: ["integration"], related: ["message-channel", "durable-subscriber"] }),
  p("Channel Adapter", "integration", "Connect an application to a messaging system through an adapter.", ["eip"], { related: ["adapter"], categories: ["integration"] }),
  p("Messaging Bridge", ["integration", "cloud"], "Connect two messaging systems so messages can cross between them.", ["eip", "azure"], { categories: ["integration", "cloud"], related: ["channel-adapter", "message-translator"] }),
  p("Message Bus", "integration", "Give applications a shared communication backbone with a common command set.", ["eip"], { categories: ["integration"], related: ["message-broker", "publish-subscribe-channel"] }),
  p("Message Router", "integration", "Consume from one channel and republish to another based on conditions.", ["eip"], { related: ["content-based-router"], categories: ["integration"] }),
  p("Content-Based Router", "integration", "Route a message according to fields inside the message.", ["eip"], { related: ["message-router"], categories: ["integration"] }),
  p("Message Filter", "integration", "Drop messages that do not match a criterion.", ["eip"], { categories: ["integration"], related: ["content-based-router", "message-router"] }),
  p("Dynamic Router", "integration", "Let routing rules change while the system is running.", ["eip"], { categories: ["integration"], related: ["content-based-router", "recipient-list"] }),
  p("Recipient List", "integration", "Send a message to a computed list of recipients.", ["eip"], { categories: ["integration"], related: ["publish-subscribe-channel", "splitter"] }),
  p("Splitter", "integration", "Break a composite message into a sequence of individual messages.", ["eip"], { related: ["aggregator"], categories: ["integration"] }),
  p("Aggregator", "integration", "Collect related messages and combine them into one.", ["eip"], { related: ["splitter"], categories: ["integration"] }),
  p("Resequencer", "integration", "Put a stream of out-of-order messages back into sequence.", ["eip"], { categories: ["integration"], related: ["aggregator", "splitter"] }),
  p("Composed Message Processor", "integration", "Split a message, route the parts, and reaggregate the results.", ["eip"], { related: ["splitter", "aggregator"], categories: ["integration"] }),
  p("Scatter-Gather", ["integration", "cloud"], "Broadcast a request and aggregate the replies.", ["eip", "aws-cloud-patterns"], { categories: ["integration", "cloud"], related: ["splitter", "aggregator"] }),
  p("Routing Slip", "integration", "Attach the route to the message so each step knows the next hop.", ["eip"], { related: ["process-manager"], categories: ["integration"] }),
  p("Process Manager", "integration", "Keep the state of a multi-step process and decide the next message.", ["eip"], { related: ["saga"], categories: ["integration"] }),
  p("Message Broker", "integration", "Decouple senders and receivers through a central broker.", ["eip"], { related: ["broker"], categories: ["integration"] }),
  p("Message Translator", "integration", "Convert a message from one format to another.", ["eip"], { related: ["adapter"], categories: ["integration"] }),
  p("Envelope Wrapper", "integration", "Wrap a message with headers or encryption required by the next hop.", ["eip"], { categories: ["integration"], related: ["message", "content-enricher"] }),
  p("Content Enricher", "integration", "Add missing data to a message before it continues.", ["eip"], { categories: ["integration"], related: ["content-filter", "message-translator"] }),
  p("Content Filter", "integration", "Remove unneeded data from a message.", ["eip"], { categories: ["integration"], related: ["content-enricher", "claim-check"] }),
  p("Claim Check", ["integration", "cloud"], "Store a large payload and send a token that can retrieve it later.", ["eip", "azure"], { categories: ["integration", "cloud"], related: ["message", "content-filter"] }),
  p("Normalizer", "integration", "Convert messages that arrive in different formats into one common format.", ["eip"], { related: ["canonical-data-model"], categories: ["integration"] }),
  p("Canonical Data Model", "integration", "Agree on one data format that every application translates to and from.", ["eip"], { categories: ["integration"] }),
  p("Messaging Endpoint", "integration", "Connect an application to a messaging channel.", ["eip"], { categories: ["integration"], related: ["messaging-gateway", "polling-consumer"] }),
  p("Messaging Gateway", "integration", "Hide messaging behind a domain-specific interface.", ["eip"], { related: ["gateway"], categories: ["integration"] }),
  p("Messaging Mapper", "integration", "Move data between domain objects and messages.", ["eip"], { related: ["data-mapper"], categories: ["integration"] }),
  p("Transactional Client", "integration", "Let a client control transactions with the messaging system.", ["eip"], { categories: ["integration"], related: ["guaranteed-delivery", "inbox-and-outbox"] }),
  p("Polling Consumer", "integration", "Have the consumer ask for the next message when it is ready.", ["eip"], { related: ["event-driven-consumer"], categories: ["integration"] }),
  p("Event-Driven Consumer", "integration", "Have the messaging system deliver a message as soon as it arrives.", ["eip"], { related: ["polling-consumer"], categories: ["integration"] }),
  p("Competing Consumers", ["integration", "cloud"], "Let several consumers pull from the same channel so work is shared.", ["eip", "azure", "architecture-styles", "ms-cloud-patterns"], { related: ["message-dispatcher"], categories: ["integration", "cloud"] }),
  p("Message Dispatcher", "integration", "Have one consumer receive messages and hand them to a pool of performers.", ["eip"], { related: ["competing-consumers"], categories: ["integration"] }),
  p("Selective Consumer", "integration", "Let a consumer accept only messages that match a criterion.", ["eip"], { categories: ["integration"], related: ["message-filter", "competing-consumers"] }),
  p("Durable Subscriber", "integration", "Keep a subscription alive so a consumer still receives messages sent while it was offline.", ["eip"], { categories: ["integration"], related: ["publish-subscribe-channel", "guaranteed-delivery"] }),
  p("Idempotent Receiver", ["integration", "cloud"], "Make repeated delivery of the same message safe.", ["eip", "azure"], { aliases: ["Idempotent Consumer"], categories: ["integration", "cloud"] }),
  p("Service Activator", "integration", "Invoke a service when a message arrives.", ["eip", "j2ee"], { categories: ["integration"], related: ["messaging-gateway", "command"] }),
  p("Control Bus", "integration", "Use a separate messaging path to administer and monitor the integration solution.", ["eip"], { categories: ["integration"], related: ["message-bus", "wire-tap"] }),
  p("Detour", "integration", "Send a message through extra validation or diagnostic steps when a condition is met.", ["eip"], { categories: ["integration"], related: ["wire-tap", "message-router"] }),
  p("Wire Tap", "integration", "Copy each message to a second channel for inspection without disturbing the main flow.", ["eip"], { categories: ["integration"], related: ["detour", "message-history"] }),
  p("Message History", "integration", "Record the path a message took through the system.", ["eip"], { categories: ["integration"], related: ["wire-tap", "correlation-identifier"] }),
  p("Message Store", "integration", "Keep a copy of messages for later audit or replay.", ["eip"], { categories: ["integration"], related: ["message-history", "event-sourcing"] }),
  p("Smart Proxy", "integration", "Track request-reply pairs on behalf of a service that cannot store return addresses.", ["eip"], { related: ["proxy"], categories: ["integration"] }),
  p("Test Message", "integration", "Inject a message that confirms a component is healthy.", ["eip"], { categories: ["integration"], related: ["wire-tap", "message"] }),
  p("Channel Purger", "integration", "Remove leftover messages from a channel.", ["eip"], { categories: ["integration"], related: ["message-channel", "dead-letter-channel"] }),

  // --- Azure / distributed ---
  p("Ambassador", ["distributed", "cloud"], "Send network requests through a helper process that handles retries, logging, or security.", ["azure", "medium-cloud"], { related: ["sidecar", "proxy"], categories: ["distributed", "cloud"] }),
  p("Anti-Corruption Layer", ["domain-modeling", "cloud"], "Translate between a new model and a legacy or foreign model so the new model stays clean.", ["ddd", "azure", "aws-cloud-patterns"], { related: ["adapter", "facade"], categories: ["domain-modeling", "cloud"] }),
  p("Asynchronous Request-Reply", ["distributed", "cloud"], "Accept a request immediately and let the client poll or wait for the result.", ["azure"], { related: ["request-reply"], categories: ["distributed", "cloud"] }),
  p("Backends for Frontends", ["distributed", "cloud"], "Give each frontend its own backend tailored to that client's needs.", ["azure", "architecture-styles", "medium-cloud"], { aliases: ["BFF"], related: ["api-gateway"], categories: ["distributed", "cloud"] }),
  p("Bulkhead", ["distributed", "cloud"], "Isolate resources into pools so a failure in one pool does not sink the rest.", ["azure", "medium-cloud"], { related: ["circuit-breaker"], categories: ["distributed", "cloud"] }),
  p("Cache-Aside", ["distributed", "cloud"], "Load data into a cache on demand and keep the cache and store loosely coupled.", ["azure", "ms-cloud-patterns", "medium-cloud"], { related: ["caching"], categories: ["distributed", "cloud"] }),
  p("Choreography", ["distributed", "cloud"], "Let each service decide the next step of a business operation without a central orchestrator.", ["azure", "aws-cloud-patterns"], { aliases: ["Saga Choreography"], related: ["saga", "process-manager", "saga-orchestration"], categories: ["distributed", "cloud"] }),
  p("Circuit Breaker", ["distributed", "cloud"], "Stop calling a failing dependency for a while so it can recover and callers fail fast.", ["azure", "architecture-styles", "ms-cloud-patterns", "aws-cloud-patterns", "medium-cloud"], { related: ["retry", "bulkhead"], categories: ["distributed", "cloud"] }),
  p("Compensating Transaction", ["distributed", "cloud"], "Undo completed steps when a later step of an eventually consistent operation fails.", ["azure", "ms-cloud-patterns"], { related: ["saga"], categories: ["distributed", "cloud"] }),
  p("Compute Resource Consolidation", ["distributed", "cloud"], "Combine several tasks into one computational unit to reduce overhead.", ["azure", "ms-cloud-patterns"], { categories: ["distributed", "cloud"], related: ["serverless-architecture", "sidecar"] }),
  p("CQRS", ["distributed", "cloud"], "Use different models for reading data and for updating it.", ["azure", "ms-cloud-patterns"], { related: ["event-sourcing", "materialized-view"], categories: ["distributed", "cloud"] }),
  p("Deployment Stamps", ["distributed", "cloud"], "Deploy independent copies of an application, including its data stores, as stamps.", ["azure"], { related: ["sharding"], categories: ["distributed", "cloud"] }),
  p("Event Sourcing", ["distributed", "cloud"], "Store every change as an event and rebuild state by replaying those events.", ["azure", "ms-cloud-patterns", "aws-cloud-patterns", "medium-cloud"], { related: ["cqrs"], categories: ["distributed", "cloud"] }),
  p("External Configuration Store", ["distributed", "cloud"], "Keep configuration outside the deployment package in a central store.", ["azure", "ms-cloud-patterns", "medium-cloud"], { categories: ["distributed", "cloud"] }),
  p("Federated Identity", ["distributed", "cloud"], "Delegate authentication to an external identity provider.", ["azure", "ms-cloud-patterns"], { categories: ["distributed", "cloud"], related: ["gatekeeper", "valet-key"] }),
  p("Gatekeeper", ["distributed", "cloud"], "Validate and sanitize requests on a dedicated host before they reach private backends.", ["azure", "ms-cloud-patterns"], { related: ["gateway"], categories: ["distributed", "cloud"] }),
  p("Gateway Aggregation", ["distributed", "cloud"], "Have a gateway combine several backend calls into one client request.", ["azure"], { related: ["api-gateway"], categories: ["distributed", "cloud"] }),
  p("Gateway Offloading", ["distributed", "cloud"], "Move shared work such as TLS termination or authentication onto a gateway.", ["azure"], { related: ["api-gateway"], categories: ["distributed", "cloud"] }),
  p("Gateway Routing", ["distributed", "cloud"], "Expose one endpoint that routes requests to the right backend service.", ["azure"], { related: ["api-gateway"], categories: ["distributed", "cloud"] }),
  p("API Gateway", ["distributed", "cloud"], "Provide a single entry point that routes, aggregates, and offloads work for clients.", ["architecture-styles", "medium-cloud"], { related: ["gateway-routing", "backends-for-frontends", "api-composition", "hostname-routing", "path-routing", "http-header-routing"], categories: ["distributed", "cloud"] }),
  p("Geode", ["distributed", "cloud"], "Run backend nodes in several geographies, each able to serve any client.", ["azure"], { related: ["geo-replication"], categories: ["distributed", "cloud"] }),
  p("Health Endpoint Monitoring", ["distributed", "cloud"], "Expose endpoints that external tools can poll to check application health.", ["azure", "ms-cloud-patterns"], { categories: ["distributed", "cloud"], related: ["circuit-breaker", "retry"] }),
  p("Index Table", ["distributed", "cloud"], "Maintain indexes over fields that queries frequently filter on.", ["azure", "ms-cloud-patterns"], { related: ["entity-attribute-value"], categories: ["distributed", "cloud"] }),
  p("Leader Election", ["distributed", "cloud"], "Elect one instance to coordinate work among a set of peers.", ["azure", "ms-cloud-patterns"], { related: ["leader-followers"], categories: ["distributed", "cloud"] }),
  p("Materialized View", ["distributed", "cloud"], "Keep a precomputed view of data shaped for the queries that read it.", ["azure", "ms-cloud-patterns"], { related: ["cqrs", "entity-attribute-value"], categories: ["distributed", "cloud"] }),
  p("Priority Queue", ["distributed", "cloud"], "Process higher-priority requests before lower-priority ones.", ["azure", "ms-cloud-patterns"], { categories: ["distributed", "cloud"], related: ["competing-consumers", "message-channel"] }),
  p("Queue-Based Load Leveling", ["distributed", "cloud"], "Put a queue between producers and consumers to smooth bursts of load.", ["azure", "architecture-styles", "ms-cloud-patterns", "medium-cloud"], { related: ["competing-consumers"], categories: ["distributed", "cloud"] }),
  p("Quarantine", ["distributed", "cloud"], "Hold external assets until they meet an agreed quality or security bar.", ["azure"], { categories: ["distributed", "cloud"], related: ["gatekeeper", "anti-corruption-layer"] }),
  p("Rate Limiting", ["distributed", "cloud"], "Cap how quickly a client or service may consume a resource.", ["azure", "architecture-styles"], { related: ["throttling"], categories: ["distributed", "cloud"] }),
  p("Retry", ["distributed", "cloud"], "Repeat a failed operation when the failure is likely to be temporary.", ["azure", "architecture-styles", "ms-cloud-patterns", "aws-cloud-patterns", "medium-cloud"], { aliases: ["Retry with Backoff"], related: ["circuit-breaker", "retry-storm"], categories: ["distributed", "cloud"] }),
  p("Saga", ["distributed", "cloud"], "Coordinate a long-running business transaction as a sequence of local transactions.", ["azure", "architecture-styles", "aws-cloud-patterns", "medium-cloud"], { related: ["compensating-transaction", "process-manager", "saga-orchestration", "choreography"], categories: ["distributed", "cloud"] }),
  p("Scheduler Agent Supervisor", ["distributed", "cloud"], "Coordinate distributed actions with a scheduler, agents, and a supervisor.", ["azure", "ms-cloud-patterns"], { categories: ["distributed", "cloud"], related: ["saga-orchestration", "leader-election"] }),
  p("Sequential Convoy", ["distributed", "cloud"], "Process related messages in order without blocking unrelated groups.", ["azure"], { categories: ["distributed", "cloud"], related: ["competing-consumers", "resequencer"] }),
  p("Sharding", ["distributed", "cloud"], "Split a data store into horizontal partitions.", ["azure", "ms-cloud-patterns", "medium-cloud"], { aliases: ["Data Sharding"], categories: ["distributed", "cloud"] }),
  p("Sidecar", ["distributed", "cloud"], "Deploy a helper component beside an application to provide supporting features.", ["azure", "medium-cloud"], { related: ["ambassador"], categories: ["distributed", "cloud"] }),
  p("Static Content Hosting", ["distributed", "cloud"], "Serve static assets from storage built for direct client delivery.", ["azure", "ms-cloud-patterns"], { categories: ["distributed", "cloud"], related: ["cache-aside", "api-gateway"] }),
  p("Strangler Fig", ["distributed", "cloud"], "Replace a legacy system gradually by routing more functionality to a new system.", ["azure", "architecture-styles", "aws-cloud-patterns", "medium-cloud"], { aliases: ["Strangler Pattern"], categories: ["distributed", "cloud"], related: ["anti-corruption-layer", "facade"] }),
  p("Throttling", ["distributed", "cloud"], "Control resource consumption by applications, tenants, or services.", ["azure", "architecture-styles", "ms-cloud-patterns"], { related: ["rate-limiting"], categories: ["distributed", "cloud"] }),
  p("Valet Key", ["distributed", "cloud"], "Issue a limited token that lets a client access a specific resource directly.", ["azure", "ms-cloud-patterns"], { categories: ["distributed", "cloud"], related: ["federated-identity", "gatekeeper"] }),
  p("Inbox and Outbox", ["distributed", "cloud"], "Persist incoming and outgoing messages with local state so delivery stays reliable.", ["architecture-styles", "aws-cloud-patterns"], { aliases: ["Transactional Outbox"], related: ["idempotent-receiver", "event-sourcing"], categories: ["distributed", "cloud"] }),

  // --- POSA3 ---
  p("Lookup", "resource-management", "Find a resource through a lookup service instead of hard-wiring its location.", ["posa3"], { related: ["registry", "service-locator"], categories: ["resource-management"] }),
  p("Lazy Acquisition", "resource-management", "Acquire a resource only when it is first needed.", ["posa3"], { related: ["eager-acquisition", "lazy-initialization"], categories: ["resource-management"] }),
  p("Eager Acquisition", "resource-management", "Acquire resources up front so later access is predictable.", ["posa3"], { related: ["lazy-acquisition"], categories: ["resource-management"] }),
  p("Partial Acquisition", "resource-management", "Acquire only the part of a resource that is needed now.", ["posa3"], { categories: ["resource-management"], related: ["lazy-load", "lazy-acquisition"] }),
  p("Caching", "resource-management", "Keep frequently used resources close at hand and preserve their identity.", ["posa3"], { related: ["object-pool", "cache-aside"], categories: ["resource-management"] }),
  p("Coordinator", "resource-management", "Coordinate access to resources that several participants share.", ["posa3"], { categories: ["resource-management"], related: ["leasing", "lookup"] }),
  p("Resource Lifecycle Manager", "resource-management", "Manage the full lifecycle of resources on behalf of users.", ["posa3"], { categories: ["resource-management"], related: ["object-pool", "evictor"] }),
  p("Leasing", "resource-management", "Grant time-limited access to a resource and reclaim it when the lease expires.", ["posa3"], { related: ["evictor"], categories: ["resource-management"] }),
  p("Evictor", "resource-management", "Decide when and which unused resources to release.", ["posa3"], { related: ["leasing", "caching"], categories: ["resource-management"] }),

  // --- DDD ---
  p("Entity", "domain-modeling", "Model an object whose identity stays the same even as its attributes change.", ["ddd"], { related: ["value-object", "aggregate", "entity-attribute-value"], categories: ["domain-modeling"] }),
  p("Aggregate", "domain-modeling", "Cluster entities and value objects behind a root that enforces invariants.", ["ddd"], { related: ["entity", "repository"], categories: ["domain-modeling"] }),
  p("Domain Event", "domain-modeling", "Record something meaningful that happened in the domain.", ["ddd"], { related: ["event-sourcing", "observer"], categories: ["domain-modeling"] }),
  p("Domain Service", "domain-modeling", "Place a domain operation on a standalone service when it does not belong to an entity or value object.", ["ddd"], { related: ["pure-fabrication"], categories: ["domain-modeling"] }),
  p("Factory", "creational", "Encapsulate creation of a complex object or aggregate.", ["ddd"], { related: ["factory-method", "abstract-factory"], categories: ["creational"] }),
  p("Bounded Context", "domain-modeling", "Draw an explicit boundary around a model and the language that belongs to it.", ["ddd"], { related: ["context-map"], categories: ["domain-modeling"] }),
  p("Context Map", "domain-modeling", "Describe the relationships among bounded contexts.", ["ddd"], { related: ["bounded-context"], categories: ["domain-modeling"] }),
  p("Shared Kernel", "domain-modeling", "Share a small, carefully managed subset of the model between two teams.", ["ddd"], { categories: ["domain-modeling"], related: ["bounded-context", "context-map"] }),
  p("Customer-Supplier", "domain-modeling", "Make the downstream team's needs an explicit input to the upstream team's planning.", ["ddd"], { categories: ["domain-modeling"], related: ["conformist", "context-map"] }),
  p("Conformist", "domain-modeling", "Adopt the upstream model as-is when translation is not worth the cost.", ["ddd"], { related: ["anti-corruption-layer"], categories: ["domain-modeling"] }),
  p("Open Host Service", "domain-modeling", "Publish a protocol that other contexts can use to integrate.", ["ddd"], { related: ["published-language"], categories: ["domain-modeling"] }),
  p("Published Language", "domain-modeling", "Use a well-documented shared language for communication between contexts.", ["ddd"], { categories: ["domain-modeling"] }),
  p("Separate Ways", "domain-modeling", "Keep two contexts independent when integration costs more than duplication.", ["ddd"], { categories: ["domain-modeling"], related: ["bounded-context", "anti-corruption-layer"] }),
  p("Partnership", "domain-modeling", "Have two teams coordinate planning so their contexts succeed or fail together.", ["ddd"], { categories: ["domain-modeling"], related: ["shared-kernel", "customer-supplier"] }),
  p("Core Domain", "domain-modeling", "Identify the part of the model that is the product's distinctive value.", ["ddd"], { categories: ["domain-modeling"], related: ["generic-subdomain", "bounded-context"] }),
  p("Generic Subdomain", "domain-modeling", "Treat supporting capabilities that are not distinctive as generic subdomains.", ["ddd"], { categories: ["domain-modeling"], related: ["core-domain", "ubiquitous-language"] }),
  p("Intention-Revealing Interfaces", "domain-modeling", "Name types and operations so they say what they do in the ubiquitous language.", ["ddd"], { categories: ["domain-modeling"], related: ["ubiquitous-language", "side-effect-free-functions"] }),
  p("Side-Effect-Free Functions", "domain-modeling", "Put queries and calculations in operations that do not change observable state.", ["ddd"], { related: ["value-object"], categories: ["domain-modeling"] }),
  p("Ubiquitous Language", "domain-modeling", "Use one shared language among domain experts and developers inside a bounded context.", ["ddd"], { categories: ["domain-modeling"], related: ["bounded-context", "intention-revealing-interfaces"] }),
  p("Layered Architecture", "architectural", "Isolate the domain layer from UI, application, and infrastructure concerns.", ["ddd"], { related: ["layers", "hexagonal-architecture"], categories: ["architectural"] }),
  p("Big Ball of Mud", "domain-modeling", "Recognize a system with no clear boundaries so it can be contained or replaced.", ["ddd"], { categories: ["domain-modeling"], related: ["layered-architecture", "modular-monolith"] }),

  // --- GRASP ---
  p("Information Expert", "responsibility", "Assign a responsibility to the class that has the information needed to fulfill it.", ["grasp"], { related: ["low-coupling", "high-cohesion"], categories: ["responsibility"] }),
  p("Creator", "responsibility", "Assign creation of an object to a class that contains, records, or closely uses it.", ["grasp"], { related: ["factory", "low-coupling"], categories: ["responsibility"] }),
  p("Controller", "responsibility", "Give system-event handling to a non-UI object that represents a use case or the system.", ["grasp"], { related: ["facade", "front-controller"], categories: ["responsibility"] }),
  p("Indirection", "responsibility", "Insert an intermediate object so two other objects are not directly coupled.", ["grasp"], { related: ["mediator", "adapter"], categories: ["responsibility"] }),
  p("Low Coupling", "responsibility", "Assign responsibilities so dependencies between elements stay weak.", ["grasp"], { related: ["high-cohesion"], categories: ["responsibility"] }),
  p("High Cohesion", "responsibility", "Keep the responsibilities of a class or subsystem focused and related.", ["grasp"], { related: ["low-coupling"], categories: ["responsibility"] }),
  p("Polymorphism", "responsibility", "Handle type-based variation with polymorphic operations instead of explicit branching.", ["grasp"], { related: ["strategy", "protected-variations"], categories: ["responsibility"] }),
  p("Protected Variations", "responsibility", "Wrap predicted points of change behind a stable interface.", ["grasp"], { related: ["polymorphism", "adapter"], categories: ["responsibility"] }),
  p("Pure Fabrication", "responsibility", "Invent a class that is not a domain concept when that assignment better serves coupling and cohesion.", ["grasp"], { related: ["domain-service"], categories: ["responsibility"] }),

  // --- Additional cloud patterns ---
  p("Runtime Reconfiguration", ["cloud", "distributed"], "Change an application's configuration without redeploying or restarting it.", ["ms-cloud-patterns"], { related: ["external-configuration-store"], categories: ["cloud", "distributed"] }),
  p("Hostname Routing", ["cloud", "distributed"], "Expose each API service on its own hostname.", ["aws-cloud-patterns"], { related: ["path-routing", "http-header-routing", "api-gateway"], categories: ["cloud", "distributed"] }),
  p("Path Routing", ["cloud", "distributed"], "Expose each API service as a path under a shared hostname.", ["aws-cloud-patterns"], { related: ["hostname-routing", "http-header-routing", "api-gateway"], categories: ["cloud", "distributed"] }),
  p("HTTP Header Routing", ["cloud", "distributed"], "Route API requests by an HTTP header rather than by hostname or path.", ["aws-cloud-patterns"], { related: ["hostname-routing", "path-routing", "api-gateway"], categories: ["cloud", "distributed"] }),
  p("Saga Orchestration", ["cloud", "distributed"], "Use a central orchestrator to drive a saga and trigger compensation when a step fails.", ["aws-cloud-patterns"], { related: ["saga", "choreography", "process-manager"], categories: ["cloud", "distributed"] }),
  p("API Composition", ["cloud", "distributed"], "Assemble a client response by calling several services and combining their results.", ["medium-cloud"], { related: ["api-gateway", "gateway-aggregation"], categories: ["cloud", "distributed"] }),
  p("Data Lake", ["cloud"], "Store large volumes of structured and unstructured data in native form for later analysis.", ["medium-cloud"], { categories: ["cloud"], related: ["materialized-view", "cqrs"] }),
  p("Serverless Architecture", ["cloud", "architectural"], "Run application logic as managed functions that scale with demand and hide server operations.", ["medium-cloud"], { aliases: ["Function as a Service"], categories: ["cloud", "architectural"], related: ["microservices", "api-gateway"] }),
  p("Geo-Replication", ["cloud", "distributed"], "Copy data across regions so reads stay local and a region failure does not lose the dataset.", ["medium-cloud"], { related: ["geode"], categories: ["cloud", "distributed"] }),
  p("Chaos Engineering", ["cloud", "distributed"], "Inject controlled failures to learn how a system behaves under fault.", ["medium-cloud"], { related: ["circuit-breaker", "bulkhead"], categories: ["cloud", "distributed"] }),
  p("Retry Storm", ["cloud", "distributed"], "A failure mode in which many clients retry at once and overload an already struggling service.", ["medium-cloud"], { related: ["retry", "circuit-breaker"], categories: ["cloud", "distributed"] }),
  p("Immutable Infrastructure", ["cloud"], "Replace servers or images instead of changing them in place.", ["medium-cloud"], { categories: ["cloud"], related: ["runtime-reconfiguration", "deployment-stamps"] }),

  // --- Wikipedia EAV ---
  p("Entity-Attribute-Value", "enterprise", "Store sparse or user-defined attributes as entity, attribute, and value rows.", ["wikipedia-eav"], { aliases: ["EAV", "Entity–attribute–value", "Open schema", "Vertical database model"], related: ["entity", "serialized-lob", "metadata-mapping", "single-table-inheritance", "index-table", "materialized-view"], categories: ["enterprise"] }),

  // --- Action Domain Responder ---
  p("Action-Domain-Responder", ["enterprise", "architectural"], "Split one HTTP interaction into an Action, a Domain entry point, and a Responder that builds the response.", ["adr"], { aliases: ["ADR", "Action Domain Responder"], related: ["model-view-controller", "page-controller", "front-controller", "service-layer", "transaction-script", "template-view", "transform-view", "two-step-view"], categories: ["enterprise", "architectural"] }),
];
