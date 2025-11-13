import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';

type RootStackParamList = {
  Welcome: undefined;
  Login: undefined;
  Register: undefined;
};

type RegisterScreenProps = StackScreenProps<RootStackParamList, 'Register'>;

const RegisterScreen: React.FC<RegisterScreenProps> = ({ navigation }) => {
  
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.containerHeader}>
          <Text style={styles.title}>CRIE SUA CONTA</Text>
        </View>

        <View style={styles.formContainer}>
          <Text style={styles.message}>Nome completo</Text>
          <TextInput
            placeholder="Digite seu nome completo"
            style={styles.input}
          />

          <Text style={styles.message}>Data de nascimento</Text>
          <TextInput
            placeholder="dd/mm/aaaa"
            style={styles.input}
          />

          <Text style={styles.message}>Email</Text>
          <TextInput
            placeholder="Digite seu email"
            style={styles.input}
          />

          <Text style={styles.message}>Senha</Text>
          <TextInput
            placeholder="Digite sua senha"
            style={styles.input}
            secureTextEntry
          />

          <Text style={styles.message}>Confirmar senha</Text>
          <TextInput
            placeholder="Confirme sua senha..."
            style={styles.input}
            secureTextEntry
          />

          <TouchableOpacity style={styles.button} >
            <Text style={styles.buttonText}>CADASTRAR</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.buttonRegister}
            onPress={() => navigation.navigate('Login')}
          >
            <Text style={styles.registerText}>Já tem uma conta? Faça login</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    backgroundColor: '#199fa8',
  },
  containerHeader: {
    marginTop: 50,
    marginBottom: 40,
    alignContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'black',
  },
  formContainer: {
    flex: 1,
    backgroundColor: '#FFF',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    paddingHorizontal: 25,
    paddingTop: 30,
    paddingBottom: 50,
  },
  message: {
    fontSize: 20,
    marginTop: 20,
  },
  input: {
    borderBottomWidth: 1,
    height: 40,
    marginBottom: 12,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#199fa8',
    width: '100%',
    borderRadius: 4,
    paddingVertical: 10,
    marginTop: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#474747',
    fontSize: 18,
    fontWeight: 'bold',
  },
  buttonRegister: {
    marginTop: 20,
    alignSelf: 'center',
  },
  registerText: {
    color: '#a1a1a1',
  },
});

export default RegisterScreen;
