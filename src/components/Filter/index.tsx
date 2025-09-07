import { FilterStatus } from '@/types/FilterStatus';
import React from 'react'
import { Text, TouchableOpacity, TouchableOpacityProps } from 'react-native'
import { styles } from './styles';
import { StatusIcon } from '../StatusIcon';

type Props = TouchableOpacityProps & {
    status: FilterStatus;
    isActive: boolean;
}

export function Filter({ status, isActive, ...props }: Props) {
  function getTitle() {
    switch(status) {
      case FilterStatus.ALL:
        return 'Todos'
      case FilterStatus.DONE:
        return 'Comprados'
      case FilterStatus.PENDING:
        return 'Pendentes'
      default:
        return 'Todos'
    }
  }

  return (
    <TouchableOpacity activeOpacity={0.8} style={[styles.container, { opacity: isActive ? 1 : 0.5 }]} {...props}>

        <StatusIcon status={status} />

        <Text style={styles.title}>{getTitle()}</Text>
        
    </TouchableOpacity>
  )
}
