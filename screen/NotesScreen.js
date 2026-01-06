import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  TouchableOpacity
} from 'react-native';

import {
  initDB,
  getNotes,
  addNote,
  updateNote,
  deleteNote
} from '../basedonne/basedonne';

export default function NotesScreen() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState('');
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    await initDB();
    const data = await getNotes();
    setNotes(data);
  };

  const handleAddOrUpdate = async () => {
    if (text.trim() === '') return;

    if (editingId === null) {
      // Ajouter
      await addNote(text);
    } else {
      // Modifier
      await updateNote(editingId, text);
      setEditingId(null);
    }

    setText('');
    loadNotes();
  };

  const handleEdit = (note) => {
    setText(note.text);
    setEditingId(note.id);
  };

  const handleDelete = async (id) => {
    await deleteNote(id);
    loadNotes();
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20, marginBottom: 10 }}>
        📝 Gestion des notes
      </Text>

      <TextInput
        placeholder="Écrire une note..."
        value={text}
        onChangeText={setText}
        style={{
          borderWidth: 1,
          borderColor: '#ccc',
          padding: 10,
          marginBottom: 10,
          borderRadius: 5
        }}
      />

      <Button
        title={editingId ? "Modifier la note" : "Ajouter la note"}
        onPress={handleAddOrUpdate}
      />

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id.toString()}
        style={{ marginTop: 20 }}
        renderItem={({ item }) => (
          <View
            style={{
              padding: 10,
              borderBottomWidth: 1,
              borderColor: '#eee'
            }}
          >
            <Text>{item.text}</Text>

            <View style={{ flexDirection: 'row', marginTop: 5 }}>
              <TouchableOpacity onPress={() => handleEdit(item)}>
                <Text style={{ color: 'blue', marginRight: 15 }}>
                  Modifier
                </Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => handleDelete(item.id)}>
                <Text style={{ color: 'red' }}>
                  Supprimer
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}
