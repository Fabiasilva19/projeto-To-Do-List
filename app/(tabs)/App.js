import React, { useState } from 'react';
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