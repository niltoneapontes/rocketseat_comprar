import {  FlatList, Image, Text, TouchableOpacity, View } from 'react-native';
import { styles } from './styles'
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { Filter } from '@/components/Filter';
import { FilterStatus } from '@/types/FilterStatus';
import { Item } from '@/components/Item';

const FILTER_STATUS: FilterStatus[] = [
  FilterStatus.PENDING,
  FilterStatus.DONE
]

const ITEMS = [
  { id: "1", status: FilterStatus.DONE, description: "1 pacote de café" },
  { id: "2", status: FilterStatus.PENDING, description: "3 pacotes de macarrão" },
  { id: "3", status: FilterStatus.PENDING, description: "1 pote de doce de leite" },
];

export default function App() {
  return (
    <View style={styles.container}>
        <Image source={require('@/assets/logo.png')} style={styles.logo} />
        <View style={styles.form}>
          <Input placeholder='O que você precisa comprar?' />
          <Button title='Adicionar' activeOpacity={0.8} onPress={() => {}}/>
        </View>
        <View style={styles.content}>
          <View style={styles.header}>
            {FILTER_STATUS.map((status) => {
              return <Filter key={status} status={status} isActive />
            })}
            <TouchableOpacity style={styles.clearButton} onPress={() => {}}>
              <Text style={styles.clearButtonText}>Limpar</Text>
            </TouchableOpacity>
          </View>

          <FlatList
            data={ITEMS}
            keyExtractor={item => item.id}
            renderItem={({item}) => (
              <Item
                data={item}
                onStatus={() => console.log('On status')}
                onRemove={() => console.log('On remove')}
              />
            )}
            showsVerticalScrollIndicator={false}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={() => <Text style={styles.emptyComponent}>Nenhum item por aqui...</Text>}
          />

        </View>
    </View>
  );
}