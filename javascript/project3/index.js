const quotes = [
     "Life is what happens to us while we are making other plans.",
     "You only live once,but if you do it right,once is enough.",
     "The happiness of your life depends upon the quality of your thoughts.",
     "Hope is the thing with feathers that perches in the soul.",
     "Believe you can and you are halfway there.",
     "You are braver than you believe,and stronger than you seem,and smarter then you think.",
     "No one can make you feel inferior without your consent.",
     "Great works are performed not by strength.",
     "Where there is love,there is life.",
     "Life can only be understood backwards;but it must be lived forwards.",
]

const usedIndexs =new Set()
const quoteElement = document.getElementById("quote")

function generateQuote() {
    if (usedIndexs.size >= quotes.length) {
        usedIndexs.clear()
    }

    while ( true) {
    const randomIdx = Math.floor(Math.random() * quotes.length)

    if (usedIndexs.has(randomIdx)) continue

    const quote = quotes[randomIdx]
    quoteElement.innerHTML = quote;
    usedIndexs.add(randomIdx)
    break

    }
    
}