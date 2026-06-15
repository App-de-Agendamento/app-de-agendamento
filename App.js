import 'react-native-gesture-handler';
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Linking, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';

import TelaLogin from './telas/telaLogin.js';
import TelaCadastro from './telas/telaCadastro.js';
import TelaHome from './telas/telaHome.js';
import TelaAgendar from './telas/telaAgendar.js';
import TelaConfirmacao from './telas/telaConfirmacao.js';
import TelaPagamento from './telas/telaPagamento.js';
import TelaAgradecimento from './telas/telaAgradecimento.js';
import TelaPerfil from './telas/telaPerfil.js';
import TelaSessoes from './telas/telaSessoes.js';

const Drawer = createDrawerNavigator();

const COLORS = {
  background: '#F8F7F5',
  primary: '#B9A47A',
  primaryDark: '#9D8963',
  text: '#6F624C',
  lightText: '#A89A84',
  white: '#FFFFFF',
  border: '#E7DFD2',
  card: '#EFE7D7',
};

// APP
export default function App() {
  const [tela, setTela] = useState('login');
  const [dadosAgendamento, setDadosAgendamento] = useState({});
  const [sessoes, setSessoes] = useState([]);
  const [usuarioLogadoId, setUsuarioLogadoId] = useState(null);

  function salvarLogin(id) {
    setUsuarioLogadoId(id);
    setTela('home');
  }

  function renderTela() {
    switch (tela) {
      case 'login':
        return <TelaLogin onLogin={salvarLogin} onCadastro={() => setTela('cadastro')} />;

      case 'cadastro':
        return <TelaCadastro onLogin={salvarLogin} onVoltar={() => setTela('login')} />;

      case 'home':
        return (
          <Drawer.Navigator
            screenOptions={{ headerShown: false, drawerStyle: { backgroundColor: COLORS.primaryDark, width: 260 } }}
            drawerContent={() => (
              <View style={styles.drawer}>
                <Text style={styles.drawerTitulo}>Menu</Text>
                <TouchableOpacity style={styles.drawerItem} onPress={() => setTela('perfil')}><Text style={styles.drawerText}>Perfil</Text></TouchableOpacity>
                <TouchableOpacity style={styles.drawerItem} onPress={() => Linking.openURL('https://maps.app.goo.gl/cqGzgoxGXDJmNJ9x9')}><Text style={styles.drawerText}>Localização</Text></TouchableOpacity>
                <TouchableOpacity style={styles.drawerItem} onPress={() => setTela('sessoes')}><Text style={styles.drawerText}>Sessões</Text></TouchableOpacity>
                <TouchableOpacity style={styles.drawerItem} onPress={() => { setUsuarioLogadoId(null); setTela('login'); }}><Text style={styles.drawerText}>Sair</Text></TouchableOpacity>
              </View>
            )}
          >
            <Drawer.Screen name="Home">
              {(props) => (
                <TelaHome {...props} onAgendar={() => setTela('agendar')} onLogout={() => { setUsuarioLogadoId(null); setTela('login'); }} onPerfil={() => setTela('perfil')} onSessoes={() => setTela('sessoes')} />
              )}
            </Drawer.Screen>
          </Drawer.Navigator>
        );

      case 'agendar':
        return <TelaAgendar onVoltar={() => setTela('home')} onConfirmar={(dados) => { setDadosAgendamento(dados); setTela('confirmacao'); }} />;

      case 'confirmacao':
        return <TelaConfirmacao dados={dadosAgendamento} usuarioId={usuarioLogadoId} onPagamento={() => setTela('pagamento')} onVoltar={() => setTela('agendar')} />;

      case 'pagamento':
        return <TelaPagamento onPagar={() => setTela('agradecimento')} />;

      case 'agradecimento':
        return <TelaAgradecimento onHome={() => setTela('home')} />;

      case 'perfil':
        case 'perfil':
          return (
            <TelaPerfil 
              usuarioId={usuarioLogadoId} // AQUI: Passamos o ID do usuário logado
              onVoltar={() => setTela('home')} 
            />
          );

      case 'sessoes':
        return <TelaSessoes sessoes={sessoes} setSessoes={setSessoes} usuarioId={usuarioLogadoId} onVoltar={() => setTela('home')} />;

      default:
        return <TelaLogin onLogin={salvarLogin} />;
    }
  }

  return <NavigationContainer>{renderTela()}</NavigationContainer>;
}

// ESTILO
const styles = StyleSheet.create({

  drawer: {
    flex: 1,
    backgroundColor: COLORS.primaryDark,
    paddingTop: 80,
    paddingHorizontal: 20,
  },

  drawerTitulo: {
    color: COLORS.white,
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 35,
    textAlign: 'center',
  },

  drawerItem: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    paddingVertical: 15,
    paddingHorizontal: 18,
    borderRadius: 16,
    marginBottom: 15,
  },

  drawerText: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: '600',
  },

});