import React, { useState } from 'react';
import { StyleSheet, View, Text, Image, TextInput, Button, ScrollView, Alert } from 'react-native';

const TarjetaPerfil = ({ usuario, onTelefonoChange }) => {
  return (
    <View style={styles.tarjeta}>
      <Image 
        source={{ uri: 'https://i.imgur.com/L52uNB3.jpeg' }} 
        style={styles.fotoPerfil}
      />
      <Text style={styles.nombre}>{usuario.nombre}</Text>
      <Text style={styles.email}>{usuario.email}</Text>
      <Text style={styles.label}>Teléfono:</Text>
      <TextInput
        style={styles.input}
        value={usuario.telefono}
        onChangeText={onTelefonoChange}
        placeholder="Ingresa tu teléfono"
        keyboardType="phone-pad"
      />
    </View>
  );
};

export default function App() {
  const [usuario, setUsuario] = useState({
    nombre: 'Diego Carvajal',
    email: 'diego.carvajal@ecoexpress.com',
    telefono: '+593 98 438 8496'
  });

  const handleTelefonoChange = (nuevoTelefono) => {
    setUsuario({ ...usuario, telefono: nuevoTelefono });
  };

  const guardarCambios = () => {
    Alert.alert('Éxito', 'Cambios guardados exitosamente');
  };

  return (
    <ScrollView style={styles.contenedor} contentContainerStyle={styles.contenidoScroll}>
      <View style={styles.pantalla}>
        <Text style={styles.titulo}>Mi Perfil - EcoExpress</Text>
        <TarjetaPerfil 
          usuario={usuario} 
          onTelefonoChange={handleTelefonoChange}
        />
        <View style={styles.botonContainer}>
          <Button
            title="Guardar Cambios"
            onPress={guardarCambios}
            color="#2E8B57"
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  contenidoScroll: {
    flexGrow: 1,
  },
  pantalla: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    minHeight: '100%',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2E8B57',
    marginBottom: 30,
    marginTop: 50,
    textAlign: 'center',
  },
  tarjeta: {
    backgroundColor: 'white',
    padding: 25,
    borderRadius: 15,
    width: '90%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    marginBottom: 30,
  },
  fotoPerfil: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
    borderWidth: 3,
    borderColor: '#2E8B57',
  },
  nombre: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
    textAlign: 'center',
  },
  email: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
    textAlign: 'center',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    alignSelf: 'flex-start',
    marginBottom: 8,
    marginLeft: 5,
  },
  input: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    backgroundColor: '#F9F9F9',
    marginBottom: 10,
  },
  botonContainer: {
    width: '90%',
    marginTop: 10,
  },
});