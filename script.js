const yaer = 3000
let message = null

/* Условие проверки или соответствия значения */
if (yaer === 2026) {
    message = 'Начинаю учиться!'
    console.log(message)
} else if (yaer === 3000){ /* можно использовать бесконечное количество раз */
    console.log('Мы в будущем')
} else {
    console.log('Что-то не так с временем!')
}

/* Второй способ записи */

const yaer1 = 2025
/* Тернарный оператор (?), заменяет if и else через : , может быть бесконечное множество */
const message1 = yaer1 === 2025 ? 'Уже прошел год!' : 'Уже много времени прошло или мало...'

console.log(message1)

/* Логическиq оператор или - ||*/

false || false /* || значение 'или', false */
true || false /* true, если хоть один оператор равен true */
false || true /* true */
true || true /* true */

const age = 17
const withParent = false

if (age > 18 || withParent) {
    console.log('Проходите')
} else {
    console.log('Несовершеннолетнему без сопровождения нельзя!')
}
/* Проверка осуществляется до первого значения true и выводит его, прекращая проверку дальше,
если все значения false, то выводит последний */
const result = '' || false || null ||  undefined || 0 || 'Привет' || 'Пока'

console.log(result)

/* Логическиq оператор и - &*/

false && false /* false */
true && false /* false */
false && true /* false */
true && true /* true */

const moneyInWallet = 5 
const iceCreamPrice = 2
const isStoreOpen = true

if (iceCreamPrice < moneyInWallet && isStoreOpen) {
    console.log ('Вот ваше мороженое!') 
} else {
    console.log('Магазин закрыт =(')
}
/* Проверка осуществляется до первого значения false и выводит его, прекращая проверку дальше,
если все значения true, то выводит последний */
const result2 = 'Привет' && true && 5 && null && 10
console.log(result2)

const age1 = 16
const isYoung = age < 18
/* если левое значение true, то выполнится инструкция после оператора &&,
лучше такой способ избегать и писать по стандарту через if*/
isYoung && console.log('Покажите паспорт!')

/* Оператор не - !, делает обратные значения true or false */
console.log(!'') // true
console.log(!'Привет') // false
console.log(!0) // true
console.log(!111) // false

const name = 'Павел'
const age2 = 25
const hasMuchMoney = false
const hasGoodJob = false
const hasMotivation = true
const hasFreeTime = true
/* оператор && проверяется раньше, приоритет больше чем у || */
if (name !== 'Павел') {
    console.log('Вы не Павел, позовите Павла!')
} else if (age2 < 14) {
    console.log('Еще рано думать о взрослой жизни')
} else if (!hasMuchMoney || !hasGoodJob || hasMotivation && hasFreeTime) {
    console.log('Павел тебе нужно учить Frontend')
} else {
    console.log('Ты либо богат, либо у тебя и так хорошая работа, либо тебе это не нужно')
}

/* Оператор нулевого слияния ?? */

const a = 0
const b = 100

const result1 = a || b
const result3 = a ?? b /* если первый операнд не равен null и undefined, выражение вернет
значение первого операнда, в ином случает второго операнда после оператора ?? */

console.log(result1)
console.log(result3)

