import { useState } from 'react';
   
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  FlatList, 
  KeyboardAvoidingView, 
  Platform, 
  Keyboard 
} from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingTop: 20,
    paddingBottom: 20,
    backgroundColor: '#539adb',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  listContainer: {
    paddingBottom: 20,
  },
  item: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: '#8cb1e7',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    alignItems: 'center',
    top:70,
  },
  square: {
    width: 20,
    height: 24,
    backgroundColor: '#1e6780',
    opacity: 0.4,
    borderRadius: 5,
    marginRight: 15,
    top:8,

  },
  itemText: {
    fontSize: 16,
    color: '#f7ebeb',
      top:8,
  },
  inputWrapper: {
    width: '90%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  input: {
    paddingVertical: 15,
    paddingHorizontal: 15,
    backgroundColor: '#FFF',
    borderRadius: 80,
    borderColor: '#C0C0C0',
    borderWidth: 5,
    width: '100%',
    bottom:750,
    

  },
  addWrapper: {
    width: 60,
    height: 60,
    backgroundColor: '#FFF',
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#C0C0C0',
    borderWidth: 1,
    bottom:750,
  },
  addText: {
    fontSize: 30,
    color: '#55CCF4',
   
  },
});

export default function App() {
  const [task, setTask] = useState('');
  const [taskList, setTaskList] = useState([]);

  // Função para adicionar nova tarefa
  const handleAddTask = () => {
    if (task.trim().length > 0) {
      setTaskList([...taskList, { id: Date.now().toString(), text: task }]);
      setTask('');
      Keyboard.dismiss();
    }
  };

  // Função para remover tarefa
  const completeTask = (id) => {
    setTaskList(taskList.filter(item => item.id !== id));
  };

  return (
    <View style={styles.container}>
      {/* Cabeçalho */}
      <View style={styles.header}>
        <Text style={styles.title}>Minhas Tarefas</Text>
      </View>

      {/* Lista de Itens */}
      <FlatList
        data={taskList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => completeTask(item.id)}>
            <View style={styles.item}>
              <View style={styles.square} />
              <Text style={styles.itemText}>{item.text}</Text>
            </View>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.listContainer}
      />

      {/* Input de escrita de tarefa */}
      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.inputWrapper}
      >
        <TextInput 
          style={styles.input} 
          placeholder={'Escreva uma tarefa...'} 
          value={task}
          onChangeText={text => setTask(text)} 
        />
        <TouchableOpacity onPress={handleAddTask}>
          <View style={styles.addWrapper}>
            <Text style={styles.addText}>+</Text>
          </View>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </View>
  );
}