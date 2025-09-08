/**
 * debounceWithPriority
 * 
 * Напишите функцию debounceWithPriority(fn, delay, ctx) – "отложку" с приоритетами,
 * которая возвращает обёртку, вызывающую fn только после того, как прошло delay миллисекунд
 * с момента последнего вызова.
 * 
 * ОСОБЕННОСТЬ: Функция поддерживает систему приоритетов:
 * - Если передан аргумент { priority: number }, вызов считается приоритетным
 * - Приоритетные вызовы с более высоким числом могут прерывать ожидание обычных вызовов
 * - Если приоритет нового вызова >= приоритета ожидающего, старый вызов отменяется
 * - Обычные вызовы (без priority) имеют приоритет 0
 * 
 * В качестве контекста исполнения используется ctx.
 */

function debounceWithPriority(fn, delay, ctx) {
    // Your implementation here
}

// Примеры использования:

// Example 1: Обычный debounce (классическое поведение)
const log = (msg) => console.log(`${Date.now()}: ${msg}`);
const debouncedLog = debounceWithPriority(log, 1000, null);

debouncedLog("A"); // Ожидает 1000ms
debouncedLog("B"); // Отменяет "A", ожидает 1000ms
debouncedLog("C"); // Отменяет "B", ожидает 1000ms
// → через 1000ms выполнится только "C"

// Example 2: Приоритетные вызовы
const debouncedFn = debounceWithPriority(fn, 500, context);

debouncedFn("normal1");                    // priority: 0, ожидает 500ms
debouncedFn("normal2");                    // priority: 0, заменяет "normal1"
debouncedFn("urgent", { priority: 5 });    // priority: 5, отменяет "normal2", ожидает 500ms
debouncedFn("normal3");                    // priority: 0, НЕ отменяет "urgent" (0 < 5)
debouncedFn("critical", { priority: 10 }); // priority: 10, отменяет "urgent", ожидает 500ms
// → через 500ms выполнится только "critical"

// Example 3: Смешанные сценарии
/**
 * Временная диаграмма:
 * 
 * Time:     0ms   100ms  200ms  300ms  400ms  500ms  600ms  700ms  1000ms
 *           |     |      |      |      |      |      |      |      |
 * Calls:    A     B      C(p:3) D      E(p:5) F      G(p:2) H      
 *           |     |      |      |      |      |      |      |      |
 * Actions:  ⏰    ⏰     ✨     ⏰     ✨     ⏰     ❌     ⏰     ✓
 * Priority: 0     0      3      0      5      0      2      0      
 * Execute:                                                   H      
 * 
 * Legend:
 * ⏰ = Start/restart timer (normal replacement)
 * ✨ = Start/restart timer (priority replacement) 
 * ❌ = Ignored (lower priority)
 * ✓ = Execute
 * 
 * Объяснение:
 * t=0ms:   Call('A', priority:0) → Start timer
 * t=100ms: Call('B', priority:0) → Replace 'A', restart timer
 * t=200ms: Call('C', priority:3) → Replace 'B' (3 > 0), restart timer
 * t=300ms: Call('D', priority:0) → Ignored (0 < 3)
 * t=400ms: Call('E', priority:5) → Replace 'C' (5 > 3), restart timer  
 * t=500ms: Call('F', priority:0) → Ignored (0 < 5)
 * t=600ms: Call('G', priority:2) → Ignored (2 < 5)
 * t=700ms: Call('H', priority:0) → Ignored (0 < 5)
 * t=900ms: Timer fires → Execute 'E'
 */

// Example 4: Приоритеты в реальной жизни
const saveDocument = debounceWithPriority(
    (content, options) => {
        console.log(`Saving: ${content}`, options);
    }, 
    2000, 
    null
);

// Пользователь печатает
saveDocument("Hello", { source: "typing" });                // priority: 0
saveDocument("Hello w", { source: "typing" });              // priority: 0  
saveDocument("Hello wo", { source: "typing" });             // priority: 0
saveDocument("Hello wor", { source: "typing" });            // priority: 0

// Пользователь нажал Ctrl+S (высокий приоритет)
saveDocument("Hello wor", { source: "hotkey", priority: 10 }); // priority: 10

// Пользователь продолжает печатать
saveDocument("Hello worl", { source: "typing" });           // priority: 0, игнорируется
saveDocument("Hello world", { source: "typing" });          // priority: 0, игнорируется

// Автосохранение
saveDocument("Hello world", { source: "auto", priority: 3 }); // priority: 3, игнорируется (3 < 10)

// → Выполнится сохранение с приоритетом 10

/**
 * Требования к реализации:
 * 
 * 1. PRIORITY PARSING: Если последний аргумент - объект с полем priority, извлечь приоритет
 * 2. PRIORITY COMPARISON: Новый вызов отменяет старый только если priority >= currentPriority  
 * 3. ARGUMENT HANDLING: Исключить объект priority из аргументов, передаваемых в fn
 * 4. CONTEXT BINDING: Использовать ctx как контекст исполнения
 * 5. TIMER MANAGEMENT: Правильно управлять таймерами при отмене/замене
 * 6. EDGE CASES: Обработать undefined priority, некорректные типы, пустые аргументы
 * 
 * Структура состояния:
 * {
 *   timeoutId: number | null,      // ID активного таймера
 *   lastArgs: any[],               // Аргументы ожидающего вызова (без priority)
 *   currentPriority: number        // Приоритет ожидающего вызова
 * }
 */