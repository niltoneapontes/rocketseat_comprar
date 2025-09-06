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
  return (
    <TouchableOpacity activeOpacity={0.8} style={[styles.container, { opacity: isActive ? 1 : 0.5 }]} {...props}>

        <StatusIcon status={status} />

        <Text style={styles.title}>{status === FilterStatus.DONE ? "Comprados" : "Pendentes"}</Text>
        
    </TouchableOpacity>
  )
}
