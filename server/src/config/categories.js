const CATEGORIES = {
  'Food':         ['swiggy','zomato','dominos','kfc','mcdonalds','pizza','burger','dunzo','blinkit'],
  'Transport':    ['uber','ola','rapido','irctc','makemytrip','redbus','petrol','fuel'],
  'Shopping':     ['amazon','flipkart','myntra','meesho','ajio','nykaa','tatacliq'],
  'Groceries':   ['bigbasket','jiomart','dmart','reliance fresh','zepto'],
  'Bills':        ['jio','airtel','bsnl','vi ','electricity','bescom','tneb','water'],
  'Entertainment':['netflix','spotify','hotstar','prime','bookmyshow','pvr','inox'],
  'Health':       ['apollo','medplus','1mg','pharmeasy','hospital','clinic'],
  'ATM':          ['atm','cash withdrawal','cash w/d'],
}

function categorise(description) {
  const desc = description.toLowerCase()
  for (const [cat, keywords] of Object.entries(CATEGORIES)) {
    if (keywords.some(k => desc.includes(k))) return cat
  }
  return 'Other'
}

module.exports = { categorise }