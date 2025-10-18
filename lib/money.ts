// Utility functions for formatting Indian Rupee (INR) amounts

export function formatINRRange(min: number, max: number): string {
  const formatAmount = (amount: number) => {
    if (amount >= 100) {
      return `₹${(amount / 100).toFixed(1)}Cr`
    }
    return `₹${amount}L`
  }
  
  if (min === max) {
    return formatAmount(min)
  }
  
  return `${formatAmount(min)} - ${formatAmount(max)}`
}

export function formatINR(amount: number): string {
  if (amount >= 10000000) { // 1 crore
    return `₹${(amount / 10000000).toFixed(1)}Cr`
  }
  if (amount >= 100000) { // 1 lakh
    return `₹${(amount / 100000).toFixed(1)}L`
  }
  if (amount >= 1000) { // 1 thousand
    return `₹${(amount / 1000).toFixed(1)}K`
  }
  return `₹${amount}`
}

export function formatLakhRange(min: number, max: number): string {
  if (min === max) {
    return `₹${min}L`
  }
  return `₹${min}L - ₹${max}L`
}

export function formatWeeksRange(min: number, max: number): string {
  if (min === max) {
    return `${min} week${min !== 1 ? 's' : ''}`
  }
  return `${min}-${max} weeks`
}

export function formatTimeline(weeks: [number, number]): string {
  return formatWeeksRange(weeks[0], weeks[1])
}

export function formatPrice(price: [number, number]): string {
  return formatLakhRange(price[0], price[1])
}

// Convert lakh to actual INR amount
export function lakhToINR(lakh: number): number {
  return lakh * 100000
}

// Convert crore to actual INR amount  
export function croreToINR(crore: number): number {
  return crore * 10000000
}
