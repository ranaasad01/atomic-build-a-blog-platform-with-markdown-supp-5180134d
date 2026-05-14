---
title: "React Hooks Deep Dive: Patterns and Pitfalls"
excerpt: "A thorough exploration of React hooks — from the fundamentals of useState and useEffect to advanced patterns with useReducer, useContext, and custom hooks."
date: "2024-03-12"
author: "Alex Morgan"
authorImage: "/images/author-alex-morgan.jpg"
tags: ["React", "JavaScript", "Web Development"]
featured: false
coverImage: "/images/react-hooks-deep-dive.jpg"
---

# React Hooks Deep Dive: Patterns and Pitfalls

React Hooks transformed how we write React components. Introduced in React 16.8, they let us use state and other React features in function components. But with great power comes great responsibility — hooks have rules and subtle behaviors that trip up even experienced developers.

## The Rules of Hooks

Before diving in, the two cardinal rules:

1. **Only call hooks at the top level** — never inside loops, conditions, or nested functions
2. **Only call hooks from React functions** — function components or custom hooks

These rules exist because React relies on the order of hook calls to associate state with the correct component instance.

## useState: Beyond the Basics

```typescript
const [count, setCount] = useState(0);
```

### Functional Updates

When new state depends on old state, use the functional form:

```typescript
// Bad: may use stale state in closures
setCount(count + 1);

// Good: always uses the latest state
setCount(prev => prev + 1);
```

### Lazy Initialization

For expensive initial state computations, pass a function:

```typescript
// Bad: runs on every render
const [data, setData] = useState(expensiveComputation());

// Good: only runs once
const [data, setData] = useState(() => expensiveComputation());
```

## useEffect: The Dependency Array

The dependency array is the source of most hook-related bugs:

```typescript
useEffect(() => {
  // Runs after every render — usually wrong
});

useEffect(() => {
  // Runs once on mount
}, []);

useEffect(() => {
  // Runs when userId changes
  fetchUser(userId);
}, [userId]);
```

### Cleanup Functions

Always clean up subscriptions, timers, and event listeners:

```typescript
useEffect(() => {
  const subscription = eventEmitter.subscribe('update', handleUpdate);

  return () => {
    subscription.unsubscribe();
  };
}, []);
```

## useReducer for Complex State

When state logic gets complex, `useReducer` provides better structure:

```typescript
type Action =
  | { type: 'INCREMENT' }
  | { type: 'DECREMENT' }
  | { type: 'RESET'; payload: number };

function reducer(state: number, action: Action): number {
  switch (action.type) {
    case 'INCREMENT': return state + 1;
    case 'DECREMENT': return state - 1;
    case 'RESET': return action.payload;
    default: return state;
  }
}

function Counter() {
  const [count, dispatch] = useReducer(reducer, 0);

  return (
    <div>
      <button onClick={() => dispatch({ type: 'DECREMENT' })}>-</button>
      <span>{count}</span>
      <button onClick={() => dispatch({ type: 'INCREMENT' })}>+</button>
      <button onClick={() => dispatch({ type: 'RESET', payload: 0 })}>Reset</button>
    </div>
  );
}
```

## Custom Hooks

Custom hooks are the killer feature — they let you extract and reuse stateful logic:

```typescript
function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue] as const;
}

// Usage
const [theme, setTheme] = useLocalStorage('theme', 'light');
```

## useMemo and useCallback

These hooks optimize performance by memoizing values and functions:

```typescript
// Memoize expensive computations
const sortedPosts = useMemo(
  () => posts.sort((a, b) => b.date.localeCompare(a.date)),
  [posts]
);

// Memoize callbacks passed to child components
const handleSubmit = useCallback(
  (data: FormData) => {
    submitForm(userId, data);
  },
  [userId]
);
```

**Warning**: Don't over-optimize. Only use these when you have a measured performance problem.

## Conclusion

Hooks are powerful but require understanding their mental model. The key insight: hooks are about synchronizing your component with external systems and state. When you think about hooks this way, the dependency array rules and cleanup patterns start to make intuitive sense.
