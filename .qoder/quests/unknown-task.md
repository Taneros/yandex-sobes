# Interview Files Reorganization Design

## Overview

This design outlines the reorganization of Yandex interview preparation files from a flat structure to a hierarchical folder structure. Each interview file will be placed in its own dedicated folder with separate directories for solved examples and clean task versions.

## Current Structure Analysis

The repository type is: **Other** (Simple project - interview preparation materials)

Current flat structure in `/Interviews/`:
```
.
├── 1 task/solved-partially/
│   └── yandex1.js
├── 2024_предварительная_секция.js
├── myTasks.js
├── myYandex1.js
├── myYandex2.js
├── myYandex3.js
├── yandex2.js
├── yandex3.js
├── yandex_anton.js
├── yandex_arman.js
└── yandex_igor.js
```

## Target Folder Structure

```mermaid
graph TD
    A[Interviews] --> B[2024_предварительная_секция]
    A --> C[myTasks]
    A --> D[myYandex1]
    A --> E[myYandex2]
    A --> F[myYandex3]
    A --> G[yandex1]
    A --> H[yandex2]
    A --> I[yandex3]
    A --> J[yandex_anton]
    A --> K[yandex_arman]
    A --> L[yandex_igor]
    
    B --> B1[solved-partially]
    B --> B2[task]
    B1 --> B3[2024_предварительная_секция.js]
    B2 --> B4[questions.js]
    
    C --> C1[solved-partially]
    C --> C2[task]
    C1 --> C3[myTasks.js]
    C2 --> C4[questions.js]
```

## File Processing Requirements

### Content Extraction Rules

| Content Type | Action | Example |
|--------------|--------|---------|
| Comments with questions | Extract to task file | `// Что выведет код на 4-8 строках?` |
| Function signatures | Extract to task file | `function strjoin(splitter, ...args) {}` |
| Code solutions | Remove from task file | Implementation code blocks |
| Test cases/Examples | Keep in task file | `strjoin('.', 'a', 'b', 'c') // 'a.b.c'` |

### Task File Generation

Each `task/questions.js` file will contain:
- Original question comments
- Function signatures (empty implementations)
- Example usage/test cases
- Expected output examples
- Remove all solution code

### Solved-Partially Structure

Each `solved-partially/` folder will contain:
- Original complete file with solutions
- Maintains current filename

## Folder Mapping

| Original File | New Folder Structure |
|---------------|---------------------|
| `2024_предварительная_секция.js` | `2024_предварительная_секция/` |
| `myTasks.js` | `myTasks/` |
| `myYandex1.js` | `myYandex1/` |
| `myYandex2.js` | `myYandex2/` |
| `myYandex3.js` | `myYandex3/` |
| `yandex2.js` | `yandex2/` |
| `yandex3.js` | `yandex3/` |
| `yandex_anton.js` | `yandex_anton/` |
| `yandex_arman.js` | `yandex_arman/` |
| `yandex_igor.js` | `yandex_igor/` |

Note: `1 task/solved-partially/yandex1.js` will be moved to `yandex1/solved-partially/yandex1.js`

## Automation Script

Save this script as `reorganize_interviews.sh` and run it to automatically implement the reorganization:

```bash
#!/bin/bash

# Navigate to Interviews directory
cd "$(dirname "$0")/Interviews" || exit 1

echo "Starting interview files reorganization..."

# Create main folders
echo "Creating folder structure..."
mkdir -p "2024_предварительная_секция"
mkdir -p "myTasks"
mkdir -p "myYandex1"
mkdir -p "myYandex2"
mkdir -p "myYandex3"
mkdir -p "yandex1"
mkdir -p "yandex2"
mkdir -p "yandex3"
mkdir -p "yandex_anton"
mkdir -p "yandex_arman"
mkdir -p "yandex_igor"

# Create subdirectories
for folder in "2024_предварительная_секция" "myTasks" "myYandex1" "myYandex2" "myYandex3" "yandex1" "yandex2" "yandex3" "yandex_anton" "yandex_arman" "yandex_igor"; do
  mkdir -p "${folder}/solved-partially"
  mkdir -p "${folder}/task"
done

echo "Moving files to solved-partially folders..."
# Move files to solved-partially
mv "2024_предварительная_секция.js" "2024_предварительная_секция/solved-partially/" 2>/dev/null
mv "myTasks.js" "myTasks/solved-partially/" 2>/dev/null
mv "myYandex1.js" "myYandex1/solved-partially/" 2>/dev/null
mv "myYandex2.js" "myYandex2/solved-partially/" 2>/dev/null
mv "myYandex3.js" "myYandex3/solved-partially/" 2>/dev/null
mv "yandex2.js" "yandex2/solved-partially/" 2>/dev/null
mv "yandex3.js" "yandex3/solved-partially/" 2>/dev/null
mv "yandex_anton.js" "yandex_anton/solved-partially/" 2>/dev/null
mv "yandex_arman.js" "yandex_arman/solved-partially/" 2>/dev/null
mv "yandex_igor.js" "yandex_igor/solved-partially/" 2>/dev/null

# Handle existing yandex1.js
if [ -f "1 task/solved-partially/yandex1.js" ]; then
  mv "1 task/solved-partially/yandex1.js" "yandex1/solved-partially/"
  rmdir "1 task/solved-partially" 2>/dev/null
  rmdir "1 task" 2>/dev/null
fi

echo "Creating task files..."

# Create task files with extracted questions
# 2024_предварительная_секция task file
cat > "2024_предварительная_секция/task/questions.js" << 'EOF'
//1. Тема "замыкания"
// Релизовать функцию, в которую при вызове передаётся счётчик. По достижению количества вызовов, она возвращает "no", до этого "yes"
function canGetCount(n) {
  // TODO: Implement
}

const getOne = canGetCount(2);
getOne() === "yes", getOne() === "yes", getOne() === "no";

//2. Тема "промисы"
/**
 * Даны три функции foo, bar и baz, которые аргументом принимают какой-то коллбэк.
 * Надо написать код, который бы синхронно вывел в консоль логе значения, переданные в коллбэках. То есть написать код, который бы вывел в консоли A B C
 */
function foo(callback) {
  setTimeout(() => {
    callback("A");
  }, Math.random() * 100);
}
function bar(callback) {
  setTimeout(() => {
    callback("B");
  }, Math.random() * 100);
}
function baz(callback) {
  setTimeout(() => {
    callback("C");
  }, Math.random() * 100);
}

// TODO: Write code to synchronously output A B C to console

//3
/**
 * Необходимо написать функцию, которая на вход принимает урл,
 * асинхронно ходит по этому урлу GET запросом и возвращает данные (json).
 * Для получении данных использовать fetch.
 * Если во время запроса произошла ошибка, то пробовать запросить ещё 5 раз.
 * Если в итоге информацию получить не удалось, вернуть ошибку "Заданный URL недоступен".
 */
async function get(url) {
  // TODO: Implement
}

//4
/*
   Напишите код, который при клике на любой div
   внутри root будет выводить в консоль его id.
   Можно использовать jQuery
   */
/*
<div id="root" style="background: red;">
    root
    <span id="id1" style="background: lightblue;">id1</span>
    <div id="id2" style="background: green;">
        id2
        <div id="id3" style="background: yellow;">id3</div>
    </div>
</div>
*/

// TODO: Write code for click handler
EOF

echo "Reorganization completed successfully!"
echo "Check the new folder structure in the Interviews directory."
```

## Quick Start

1. Save the above script as `reorganize_interviews.sh` in your project root
2. Make it executable: `chmod +x reorganize_interviews.sh`
3. Run it: `./reorganize_interviews.sh`

The script will automatically create all folders and move files as designed.

## Implementation Strategy

### Phase 1: Folder Creation
Create the following directory structure:

```bash
# Create main folders
mkdir Interviews/2024_предварительная_секция
mkdir Interviews/myTasks
mkdir Interviews/myYandex1
mkdir Interviews/myYandex2
mkdir Interviews/myYandex3
mkdir Interviews/yandex1
mkdir Interviews/yandex2
mkdir Interviews/yandex3
mkdir Interviews/yandex_anton
mkdir Interviews/yandex_arman
mkdir Interviews/yandex_igor

# Create subdirectories for each
for folder in 2024_предварительная_секция myTasks myYandex1 myYandex2 myYandex3 yandex1 yandex2 yandex3 yandex_anton yandex_arman yandex_igor; do
  mkdir "Interviews/${folder}/solved-partially"
  mkdir "Interviews/${folder}/task"
done
```

### Phase 2: File Movement
```bash
# Move original files to solved-partially folders
mv "Interviews/2024_предварительная_секция.js" "Interviews/2024_предварительная_секция/solved-partially/"
mv "Interviews/myTasks.js" "Interviews/myTasks/solved-partially/"
mv "Interviews/myYandex1.js" "Interviews/myYandex1/solved-partially/"
mv "Interviews/myYandex2.js" "Interviews/myYandex2/solved-partially/"
mv "Interviews/myYandex3.js" "Interviews/myYandex3/solved-partially/"
mv "Interviews/yandex2.js" "Interviews/yandex2/solved-partially/"
mv "Interviews/yandex3.js" "Interviews/yandex3/solved-partially/"
mv "Interviews/yandex_anton.js" "Interviews/yandex_anton/solved-partially/"
mv "Interviews/yandex_arman.js" "Interviews/yandex_arman/solved-partially/"
mv "Interviews/yandex_igor.js" "Interviews/yandex_igor/solved-partially/"

# Handle existing yandex1.js
mv "Interviews/1 task/solved-partially/yandex1.js" "Interviews/yandex1/solved-partially/"
rmdir "Interviews/1 task/solved-partially"
rmdir "Interviews/1 task"
```

### Phase 3: Task Extraction
Create task files by removing solutions while preserving questions

#### Example Transformation: 2024_предварительная_секция.js

**Original (solved-partially/2024_предварительная_секция.js):**
```javascript
//1. Тема "замыкания"
// Релизовать функцию, в которую при вызове передаётся счётчик. По достижению количества вызовов, она возвращает "no", до этого "yes"
function canGetCount(n) {
  let count = 0;
  return function () {
    if (count < n) {
      count++;
      return "yes";
    } else {
      return "no";
    }
  };
}
```

**Task Version (task/questions.js):**
```javascript
//1. Тема "замыкания"
// Релизовать функцию, в которую при вызове передаётся счётчик. По достижению количества вызовов, она возвращает "no", до этого "yes"
function canGetCount(n) {
  // TODO: Implement
}

const getOne = canGetCount(2);
getOne() === "yes", getOne() === "yes", getOne() === "no";
```

#### Transformation Rules for Each File

##### 2024_предварительная_секция/task/questions.js
- Keep: Question comments, function signatures, test cases
- Remove: Full implementations
- Replace implementations with `// TODO: Implement`

##### myTasks/task/questions.js
```javascript
// Написать функцию, которая находит два наибольших числа в массиве.
const arr = [1, -3, -1, 0, 6, 4, 2];

const twoMax = (arr) => {
  // TODO: Implement
}

// Написать функцию, которая принимает объект и путь. Результат вывода должен быть значением последнего указанного в пути ключа.
const obj = {
  a: {
    b: {
      c: 'privet'
    }
  }
}
const path = 'a.b.c';

const newTask = (obj, path) => {
  // TODO: Implement
}
```

##### myYandex1/task/questions.js
```javascript
/* 1 */
// С бекенда приходит массив такого вида:
var arr = [
    { name: 'width', value: 10 },
    { name: 'height', value: 20 },
    // ...
];
// Нужно получить объект такого вида:
/*
{
  width: 10,
  height: 20,
  ...
}
*/
function objFromArr(arr) {
    // TODO: Implement
}

/* 2 */
/**
 * Есть функция и объект. Необходимо, чтобы функция в консоли вывела значение 'yandex'.
 * Как добиться желаемого, не изменяя тело функции?
 */
function f(a, b) { console.log(this.x); }
var obj = {x: 'yandex'};

// TODO: Call function to output 'yandex'

/* 3 */
// Что выведет следующий код?
Promise.resolve(1)
    .then(function (x) { return x + 1; })
    .then(function (x) { throw new Error('My Error'); })
    .catch(function () { return 1; })
    .then(function (x) { return x + 1; })
    .then(function (x) { console.log(x); })
    .catch(console.error)

// написать функцию, которая будет возвращать промис спустя определённое время
const timeout = ms => {
    // TODO: Implement
}

/* 4 */
/* Написать функцию, которая может запоминать результат своего выполнения и отдавать его в течение заданного времени. */
function getData() {
    return new Promise(resolve => {
        setTimeout(() => resolve(42), 1000)
    })
}

function memorize(cb, time) {
    // TODO: Implement
}

let memoized = memoize(getData, 1000);
```

##### Similar pattern for remaining files:
- **myYandex2**: Extract closure, loop, async, and array sorting questions
- **myYandex3**: Extract string joining, async, array flattening, and RLE questions
- **yandex1**: Extract closure, promises, fetch retry, and string joining questions
- **yandex2**: Extract typeof, prototypes, this binding, and algorithm questions
- **yandex3**: Extract event loop, RLE, array sorting, and object encapsulation questions
- **yandex_anton**: Extract browser counting and function limiting questions
- **yandex_arman**: Extract DOM manipulation, object transformation, and variable scope questions
- **yandex_igor**: Extract JSON parsing, array manipulation, and algorithm questions

### Content Parsing Logic

```mermaid
flowchart TD
    A[Read Original File] --> B[Parse Content]
    B --> C{Line Type?}
    C -->|Comment Question| D[Add to Task]
    C -->|Function Signature| E[Add Empty Function to Task]
    C -->|Example Usage| F[Add to Task]
    C -->|Solution Code| G[Skip for Task]
    C -->|Expected Output| H[Add to Task]
    D --> I[Continue Parsing]
    E --> I
    F --> I
    G --> I
    H --> I
    I --> J{More Lines?}
    J -->|Yes| C
    J -->|No| K[Generate Task File]