import {  Alert, FlatList, Image, Text, TouchableOpacity, View } from 'react-native';
import { styles } from './styles'
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { Filter } from '@/components/Filter';
import { FilterStatus } from '@/types/FilterStatus';
import { Item } from '@/components/Item';
import { useEffect, useState } from 'react';
import { itemsStorage, ItemStorage } from '@/storage/itemsStorage';

const FILTER_STATUS: FilterStatus[] = [
  FilterStatus.ALL,
  FilterStatus.PENDING,
  FilterStatus.DONE,
]

export default function App() {
  const [filter, setFilter] = useState(FilterStatus.ALL);
  const [description, setDescription] = useState('');
  const [items, setItems] = useState<ItemStorage[]>([])

  async function handleAdd() {
    if(!description.trim()) {
      return Alert.alert('Atenção', 'Digite algo para continuar...')
    }

    const newItem = {
      id: Math.random().toString(36).substring(2),
      description,
      status: FilterStatus.PENDING
    }

    await itemsStorage.add(newItem)
    getItemsByStatus()

    Alert.alert('Adicionado', `Adicionado ${description}`)

    setDescription('')
    setFilter(FilterStatus.ALL)
  }

  function getItemsByStatus() {
    itemsStorage.getByStatus(filter)
      .then(response => setItems(response))
      .catch(error => {
        console.error(error)
        Alert.alert('Erro', 'Não foi possível listar os itens.')
      });
  }

  async function handleToggleStatus(id: string) {
    try {
      await itemsStorage.toggle(id)
      getItemsByStatus()
    } catch(error) {
      console.error(error)
      Alert.alert('Erro', 'Não foi possível mudar o status do item')
    }
  }

  async function handleRemove(id: string) {
    try {
      await itemsStorage.remove(id)
      getItemsByStatus()
    } catch(error){
      console.error(error)
      Alert.alert('Erro', 'Não foi possível remover o item')
    }
  }

  function handleClear() {
    Alert.alert('Limpar', 'Deseja mesmo limpar a sua lista?', [
      { text: 'Sim', style: 'default', onPress: async () => {
        try {
          await itemsStorage.clear()
          getItemsByStatus()
        } catch(error) {
          console.error(error)
          Alert.alert('Erro', 'Não foi possível limpar a lista.')
        }
      }},
      { text: 'Não', style: 'cancel'},
    ])
  }

  useEffect(() => {
    getItemsByStatus()
  }, [filter])

  return (
    <View style={styles.container}>
        <Image source={require('@/assets/logo.png')} style={styles.logo} />
        <View style={styles.form}>
          <Input 
            placeholder='O que você precisa comprar?' 
            onChangeText={setDescription}
            value={description}
          />
          <Button title='Adicionar' activeOpacity={0.8} onPress={handleAdd}/>
        </View>
        <View style={styles.content}>
          <View style={styles.header}>
            {FILTER_STATUS.map((status) => {
              return <Filter 
                      key={status} 
                      status={status} 
                      isActive={status === filter}
                      onPress={() => setFilter(status)}
                      />
            })}
            <TouchableOpacity style={styles.clearButton} onPress={() => handleClear()}>
              <Text style={styles.clearButtonText}>Limpar</Text>
            </TouchableOpacity>
          </View>

          <FlatList
            data={items}
            keyExtractor={item => item.id}
            renderItem={({item}) => (
              <Item
                data={item}
                onStatus={() => handleToggleStatus(item.id)}
                onRemove={() => handleRemove(item.id)}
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