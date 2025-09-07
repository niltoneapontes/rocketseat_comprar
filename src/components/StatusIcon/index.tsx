import { FilterStatus } from '@/types/FilterStatus'
import { Circle, CircleCheck, CircleDashed } from 'lucide-react-native'
import React from 'react'

export function StatusIcon({ status }: { status: FilterStatus }) {
  function getIconName() {
    switch(status) {
      case FilterStatus.ALL:
        return <Circle size={18} color='#000000' />
      case FilterStatus.DONE:
        return <CircleCheck size={18} color="#2C46B1" />
      case FilterStatus.PENDING:
        return <CircleDashed size={18} color="#000000" />
      default:
        return <Circle size={18} color='#000000' />
    }
  }

  return getIconName()
}
