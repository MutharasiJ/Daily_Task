export interface Activity {
  id: string
  type: 'todo' | 'game' | 'read' | 'translate' | 'test' | 'chat'
  description: string
  startTime: number
  duration: number
  timestamp: number
}

let activities: Activity[] = []

export const activityTracker = {
  startActivity: (type: Activity['type'], description: string): string => {
    const id = Date.now().toString()
    const activity: Activity = {
      id,
      type,
      description,
      startTime: Date.now(),
      duration: 0,
      timestamp: Date.now()
    }
    activities.push(activity)
    localStorage.setItem('activities', JSON.stringify(activities))
    return id
  },

  endActivity: (id: string) => {
    const activity = activities.find(a => a.id === id)
    if (activity) {
      activity.duration = Date.now() - activity.startTime
      localStorage.setItem('activities', JSON.stringify(activities))
    }
  },

  getActivities: (): Activity[] => {
    const stored = localStorage.getItem('activities')
    if (stored) {
      activities = JSON.parse(stored)
    }
    return activities
  },

  getActivityStats: () => {
    const stored = localStorage.getItem('activities')
    if (stored) {
      activities = JSON.parse(stored)
    }

    const stats: { [key: string]: { count: number; totalTime: number } } = {}
    
    activities.forEach(activity => {
      if (!stats[activity.type]) {
        stats[activity.type] = { count: 0, totalTime: 0 }
      }
      stats[activity.type].count++
      stats[activity.type].totalTime += activity.duration
    })

    return stats
  },

  clearActivities: () => {
    activities = []
    localStorage.setItem('activities', JSON.stringify(activities))
  }
}