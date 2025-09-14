import React, { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, Platform, Alert, Modal, Pressable } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Linking } from 'react-native';

const CONTRIBUINTES = [
    'Eronildo', 'Marcela', 'Vanio', 'Jonatas', 'Jarbeson', 'Lucas', 'Luiz Fernando', 'Samuel', 'Vitor', 'Beno', 'Outro'
];

export default function ContribuicaoScreen({ navigation }) {
    // Função para formatar data como dd/mm/yyyy
    function formatarData(isoDate) {
        if (!isoDate) return '';
        const [ano, mes, dia] = isoDate.split('-');
        return `${dia}/${mes}/${ano}`;
    }
    const [modalVisible, setModalVisible] = useState(false);
    const [search, setSearch] = useState('');
    const [nome, setNome] = useState('');
    const [nomeOutro, setNomeOutro] = useState('');
    const [finalidade] = useState('compra do alto falante');
    const [valorMensal] = useState('12');
    const [valorTotal] = useState('120');
    const [pago, setPago] = useState(false);
    const [dataPagamento, setDataPagamento] = useState('');
    const [showDate, setShowDate] = useState(false);
    const [contribuicoes, setContribuicoes] = useState([]);

    const handleAdd = async () => {
        const nomeFinal = nome === 'Outro' ? nomeOutro : nome;
        if (!nomeFinal || !dataPagamento) {
            Alert.alert('Preencha todos os campos obrigatórios!');
            return;
        }
        const novaContribuicao = {
            id: Date.now().toString(),
            nome: nomeFinal,
            finalidade,
            valorMensal,
            valorTotal,
            pago,
            dataPagamento
        };
        const novasContribuicoes = [...contribuicoes, novaContribuicao];
        setContribuicoes(novasContribuicoes);
        try {
            await AsyncStorage.setItem('contribuicoes', JSON.stringify(novasContribuicoes));
        } catch (e) {
            Alert.alert('Erro ao salvar contribuição!');
        }
        setNome('');
        setNomeOutro('');
        setPago(false);
        setDataPagamento('');
    };

    const handleShareWhatsapp = () => {
        if (contribuicoes.length === 0) {
            Alert.alert('Nenhuma contribuição para compartilhar!');
            return;
        }
        let msg = 'Lista de Contribuintes - Ministério Elohim\n';
        contribuicoes.forEach(c => {
            msg += `\nNome: ${c.nome}\nFinalidade: ${c.finalidade}\nValor Mensal: R$${c.valorMensal}\nValor Total: R$${c.valorTotal}\nPago: ${c.pago ? 'Sim' : 'Não'}\nData: ${c.dataPagamento}\n`;
        });
        const url = `https://wa.me/?text=${encodeURIComponent(msg)}`;
        Linking.openURL(url).catch(() => Alert.alert('Erro ao abrir o WhatsApp.'));
    };

    // Carregar contribuições salvas ao abrir a tela
    React.useEffect(() => {
        AsyncStorage.getItem('contribuicoes').then(data => {
            if (data) setContribuicoes(JSON.parse(data));
        });
    }, []);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Contribuição</Text>
            <View style={styles.form}>
                <Text style={styles.label}>Selecione Um Contribuinte:</Text>
                <TouchableOpacity
                    style={[styles.input, { justifyContent: 'center', minHeight: 44 }]}
                    onPress={() => setModalVisible(true)}
                >
                    <Text style={{ color: nome ? '#222' : '#888' }}>
                        {nome ? nome : 'Selecione...'}
                    </Text>
                </TouchableOpacity>
                <Modal
                    visible={modalVisible}
                    animationType="slide"
                    transparent={true}
                    onRequestClose={() => setModalVisible(false)}
                >
                    <View style={styles.modalOverlay}>
                        <View style={styles.modalContent}>
                            <Text style={{ fontWeight: 'bold', fontSize: 18, marginBottom: 8 }}>Contribuintes</Text>
                            <TextInput
                                style={[styles.input, { marginBottom: 10 }]}
                                placeholder="Buscar..."
                                value={search}
                                onChangeText={setSearch}
                                autoFocus
                            />
                            <FlatList
                                data={CONTRIBUINTES.filter(c => c.toLowerCase().includes(search.toLowerCase()))}
                                keyExtractor={item => item}
                                renderItem={({ item }) => (
                                    <Pressable
                                        style={({ pressed }) => [
                                            styles.option,
                                            nome === item && styles.optionSelected,
                                            pressed && { backgroundColor: '#f8bf2c33' }
                                        ]}
                                        onPress={() => {
                                            setNome(item);
                                            setModalVisible(false);
                                            setSearch('');
                                        }}
                                    >
                                        <Text style={{ color: nome === item ? '#f8bf2c' : '#222', fontWeight: nome === item ? 'bold' : 'normal' }}>{item}</Text>
                                    </Pressable>
                                )}
                                style={{ maxHeight: 250 }}
                            />
                            <TouchableOpacity style={[styles.button, { marginTop: 10 }]} onPress={() => setModalVisible(false)}>
                                <Text style={styles.buttonText}>Fechar</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </Modal>
                {nome === 'Outro' && (
                    <TextInput
                        style={styles.input}
                        placeholder="Digite o nome"
                        value={nomeOutro}
                        onChangeText={setNomeOutro}
                    />
                )}
                <Text style={styles.label}>Finalidade:</Text>
                <TextInput style={[styles.input, styles.readonly]} value={finalidade} editable={false} />
                <Text style={styles.label}>Valor Mensal:</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                    <TextInput style={[styles.input, styles.readonly, { width: 60 }]} value={valorMensal} editable={false} />
                    <TouchableOpacity style={styles.checkboxContainer} onPress={() => setPago(!pago)}>
                        <View style={[styles.checkbox, pago && styles.checkboxChecked]} />
                        <Text style={{ marginLeft: 6 }}>Pago</Text>
                    </TouchableOpacity>
                </View>
                <Text style={styles.label}>Valor Total:</Text>
                <TextInput style={[styles.input, styles.readonly, { width: 80 }]} value={valorTotal} editable={false} />
                <Text style={styles.label}>Data do Pagamento:</Text>
                <TouchableOpacity onPress={() => setShowDate(true)}>
                    <TextInput
                        style={styles.input}
                        value={formatarData(dataPagamento)}
                        placeholder="Selecione a data"
                        editable={false}
                    />
                </TouchableOpacity>
                {showDate && (
                    <DateTimePicker
                        value={dataPagamento ? new Date(dataPagamento) : new Date()}
                        mode="date"
                        display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                        onChange={(e, date) => {
                            setShowDate(false);
                            if (date) setDataPagamento(date.toISOString().slice(0, 10));
                        }}
                    />
                )}
                <TouchableOpacity style={styles.button} onPress={handleAdd}>
                    <Text style={styles.buttonText}>Adicionar Contribuição</Text>
                </TouchableOpacity>
            </View>
            <Text style={styles.subtitle}>Lista de Contribuintes</Text>
            <FlatList
                data={contribuicoes}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>{item.nome}</Text>
                        <Text>Finalidade: {item.finalidade}</Text>
                        <Text>Valor Mensal: R${item.valorMensal}</Text>
                        <Text>Valor Total: R${item.valorTotal}</Text>
                        <Text>Pago: {item.pago ? 'Sim' : 'Não'}</Text>
                        <Text>Data: {formatarData(item.dataPagamento)}</Text>
                    </View>
                )}
                ListEmptyComponent={<Text style={{ textAlign: 'center', color: '#888' }}>Nenhum contribuinte adicionado.</Text>}
                style={{ marginBottom: 20 }}
            />
            {/* Botões Relatório e Compartilhar removidos conforme solicitado */}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff', padding: 18 },
    title: { fontSize: 28, fontWeight: 'bold', color: '#f8bf2c', marginBottom: 10, textAlign: 'center' },
    subtitle: { fontSize: 20, fontWeight: 'bold', marginVertical: 12, color: '#333', textAlign: 'center' },
    form: { backgroundColor: '#fafafa', borderRadius: 10, padding: 14, marginBottom: 18, elevation: 2 },
    label: { fontWeight: '600', marginTop: 10, marginBottom: 2 },
    input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 5, padding: 8, marginBottom: 6, backgroundColor: '#fff' },
    readonly: { backgroundColor: '#f7f7f7', color: '#333', fontWeight: 'bold' },
    // pickerContainer e picker removidos
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.3)', justifyContent: 'center', alignItems: 'center' },
    modalContent: { backgroundColor: '#fff', borderRadius: 10, padding: 18, width: '85%', elevation: 5 },
    option: { paddingVertical: 10, paddingHorizontal: 12, borderBottomWidth: 1, borderBottomColor: '#eee' },
    optionSelected: { backgroundColor: '#f8bf2c22' },
    checkboxContainer: { flexDirection: 'row', alignItems: 'center', marginLeft: 10 },
    checkbox: { width: 18, height: 18, borderWidth: 1, borderColor: '#888', borderRadius: 4, backgroundColor: '#fff' },
    checkboxChecked: { backgroundColor: '#4caf50', borderColor: '#388e3c' },
    button: { backgroundColor: '#f8bf2c', borderRadius: 5, paddingVertical: 10, paddingHorizontal: 18, marginTop: 12 },
    buttonText: { color: '#222', fontWeight: 'bold', fontSize: 16 },
    card: { backgroundColor: '#f7f7f7', borderRadius: 8, padding: 12, marginBottom: 10, elevation: 1 },
    cardTitle: { fontWeight: 'bold', fontSize: 16, marginBottom: 2, color: '#f8bf2c' },
});