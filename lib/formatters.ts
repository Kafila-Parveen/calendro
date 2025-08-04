// Formating duration in minutes into a readable string like "1 hr 30 mins"

export function formatEventDescription(durationInMinutes: number) : string {
    const hours = Math.floor(durationInMinutes / 60) 
    const minutes = durationInMinutes % 60 

    const minutesString = `${minutes} ${minutes > 1 ? "mins" : "min"}`

    const hoursString = `${hours} ${hours > 1 ? "hrs" : "hr"}`
  
  
    if (hours === 0) return minutesString

    if (minutes === 0) return hoursString

    return `${hoursString} ${minutesString}`
  }

      // Gets the short offset string for a given timezone, like "+02:00"
    export function formatTimezoneOffset(timezone: string) {
      return new Intl.DateTimeFormat(undefined, {
        timeZone: timezone,
        timeZoneName: "shortOffset", 
      })
        .formatToParts(new Date()) 
        .find(part => part.type == "timeZoneName")?.value 
    }


    const timeFormatter = new Intl.DateTimeFormat(undefined, {
    timeStyle: "short",
  })
  
  
  export function formatTimeString(date: Date) {
    return timeFormatter.format(date)
  }

    const dateFormatter = new Intl.DateTimeFormat(undefined, {
      dateStyle: "medium",
    })
    
  
    export function formatDate(date: Date) {
      return dateFormatter.format(date)
    }


    const dateTimeFormatter = new Intl.DateTimeFormat(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    })
    

    export function formatDateTime(date: Date) {
      return dateTimeFormatter.format(date)
    }