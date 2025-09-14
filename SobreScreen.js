import React from 'react';
import { View, Text, StyleSheet, Linking, TouchableOpacity, ScrollView } from 'react-native';

export default function SobreScreen() {
    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>Ministério Elohim</Text>
            <Text style={styles.subtitle}>Sobre o Ministério</Text>
            <View style={styles.card}>
                <Text style={styles.cardTitle}>Finalidade do App</Text>
                <Text style={styles.text}>
                    Este aplicativo foi desenvolvido para facilitar o controle de contribuições, geração de relatórios e compartilhamento de informações do Ministério Elohim, promovendo transparência, organização e comunicação entre os membros.
                </Text>
            </View>
            <View style={styles.card}>
                <Text style={styles.cardTitle}>Descrição</Text>
                <Text style={styles.text}>
                    O Ministério Elohim é dedicado à adoração, comunhão e serviço cristão, promovendo ações sociais, eventos de louvor e apoio à comunidade. Nosso objetivo é levar a mensagem de fé, esperança e amor a todos.
                </Text>
            </View>
            <View style={styles.card}>
                <Text style={styles.cardTitle}>Vínculo</Text>
                <Text style={styles.text}>Vinculado à Assembleia de Deus Ministério Belém</Text>
            </View>
            <View style={styles.card}>
                <Text style={styles.cardTitle}>Endereço</Text>
                <Text style={styles.text}>
                    Bairro: Chá do Pilar{"\n"}
                    Cidade: Pilar{"\n"}
                    Estado: Alagoas{"\n"}
                    Congregação: Nicodemos
                </Text>
            </View>
            <View style={styles.card}>
                <Text style={styles.cardTitle}>Contato</Text>
                <Text style={styles.text}>E-mail: ministerioelohim@email.com</Text>
                <Text style={styles.text}>Telefone: (99) 99999-9999</Text>
                <Text style={styles.text}>Instagram: @ministerioelohim</Text>
                <TouchableOpacity
                    style={styles.button}
                    onPress={() => Linking.openURL('https://www.instagram.com/ministerioelohim')}
                >
                    <Text style={styles.buttonText}>Acessar Instagram</Text>
                </TouchableOpacity>
            </View>
            <Text style={styles.credito}>Desenvolvido por Ivonildo Lima</Text>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flexGrow: 1, backgroundColor: '#fff', padding: 24, alignItems: 'center' },
    title: { fontSize: 28, fontWeight: 'bold', color: '#f8bf2c', marginBottom: 10, textAlign: 'center' },
    subtitle: { fontSize: 20, fontWeight: 'bold', color: '#333', marginBottom: 10, textAlign: 'center' },
    card: { backgroundColor: '#f7f7f7', borderRadius: 10, padding: 16, marginBottom: 16, width: '100%', elevation: 2 },
    cardTitle: { fontSize: 16, fontWeight: 'bold', color: '#f8bf2c', marginBottom: 6, textAlign: 'center' },
    text: { fontSize: 15, color: '#444', marginBottom: 6, textAlign: 'center' },
    button: { backgroundColor: '#f8bf2c', borderRadius: 5, paddingVertical: 10, paddingHorizontal: 18, marginTop: 12, alignSelf: 'center' },
    buttonText: { color: '#222', fontWeight: 'bold', fontSize: 16 },
    credito: { marginTop: 30, fontSize: 13, color: '#888', textAlign: 'center', fontStyle: 'italic' },
});
