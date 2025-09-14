import React, { useEffect, useState } from 'react';
import DateTimePicker from '@react-native-community/datetimepicker';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Alert, TextInput } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { Linking } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';


export default function RelatorioScreen() {
    const [contribuicoes, setContribuicoes] = useState([]);
    const [editModal, setEditModal] = useState(false);
    const [editNome, setEditNome] = useState('');
    const [editValor, setEditValor] = useState('');
    const [editData, setEditData] = useState('');
    const [showDate, setShowDate] = useState(false);
    useEffect(() => {
        const unsubscribe = setInterval(() => {
            AsyncStorage.getItem('contribuicoes').then(data => {
                if (data) setContribuicoes(JSON.parse(data));
            });
        }, 1000);
        return () => clearInterval(unsubscribe);
    }, []);
    // Agrupa contribuições pagas por contribuinte
    const pagosPorContribuinte = {};
    contribuicoes.forEach(c => {
        if (c.pago) {
            if (!pagosPorContribuinte[c.nome]) pagosPorContribuinte[c.nome] = [];
            pagosPorContribuinte[c.nome].push(c);
        }
    });

    // Lista de contribuintes pagos (um card por contribuinte)
    const listaPagos = Object.keys(pagosPorContribuinte).map(nome => {
        const contribs = pagosPorContribuinte[nome];
        // Assume que valorTotal é igual em todas as contribuições do mesmo contribuinte
        const valorTotal = Number(contribs[0].valorTotal) || 0;
        const valorPago = contribs.reduce((acc, c) => acc + Number(c.valorMensal), 0);
        const valorRestante = Math.max(valorTotal - valorPago, 0);
        // Data do último pagamento
        const ultimaData = contribs[contribs.length - 1].dataPagamento;
        return {
            id: contribs[0].id,
            nome,
            valorPago,
            valorTotal,
            valorRestante,
            ultimaData
        };
    });

    // Soma dos valores pagos de todos
    const totalPago = listaPagos.reduce((acc, c) => acc + c.valorPago, 0);

    // Compartilhar relatório via WhatsApp
    const handleShareWhatsapp = () => {
        if (listaPagos.length === 0) {
            Alert.alert('Nenhum contribuinte pago para compartilhar!');
            return;
        }
        let msg = '📋 *Relatório de Contribuintes Pagos*\n_Ministério Elohim_\n\n';
        listaPagos.forEach((c, idx) => {
            msg += `*${idx + 1}. ${c.nome}*\n`;
            msg += `  • Valor Pago: *R$${c.valorPago}*\n`;
            msg += `  • Valor Restante: *R$${c.valorRestante}*\n`;
            msg += `  • Último Pagamento: ${formatarData(c.ultimaData)}\n\n`;
        });
        msg += `*Total Pago:* _R$${totalPago}_`;
        const url = `https://wa.me/?text=${encodeURIComponent(msg)}`;
        Linking.openURL(url).catch(() => Alert.alert('Erro ao abrir o WhatsApp.'));
    };

    // Função para formatar data como dd/mm/yyyy
    function formatarData(isoDate) {
        if (!isoDate) return '';
        const [ano, mes, dia] = isoDate.split('-');
        return `${dia}/${mes}/${ano}`;
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Contribuintes Pagos</Text>
            <FlatList
                data={listaPagos}
                keyExtractor={item => item.nome}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>{item.nome}</Text>
                        <Text>Valor Pago: R${item.valorPago}</Text>
                        <Text>Valor Restante: R${item.valorRestante}</Text>
                        <Text>Data Último Pagamento: {formatarData(item.ultimaData)}</Text>
                        <View style={{ flexDirection: 'row', marginTop: 8, gap: 12 }}>
                            <TouchableOpacity
                                style={[styles.actionButton, { backgroundColor: '#e53935' }]}
                                onPress={async () => {
                                    // Excluir todas as contribuições desse contribuinte (pagas e não pagas)
                                    const novas = contribuicoes.filter(c => c.nome !== item.nome);
                                    setContribuicoes(novas);
                                    await AsyncStorage.setItem('contribuicoes', JSON.stringify(novas));
                                }}
                            >
                                <FontAwesome name="trash" size={18} color="#fff" />
                                <Text style={styles.actionText}>Excluir</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.actionButton, { backgroundColor: '#f8bf2c' }]}
                                onPress={() => {
                                    setEditNome(item.nome);
                                    setEditValor(String(item.valorPago));
                                    setEditData(item.ultimaData);
                                    setEditModal(true);
                                }}
                            >
                                <FontAwesome name="edit" size={18} color="#222" />
                                <Text style={[styles.actionText, { color: '#222' }]}>Editar</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
                ListEmptyComponent={<Text style={{ textAlign: 'center', color: '#888' }}>Nenhum contribuinte pago.</Text>}
                style={{ marginBottom: 20 }}
            />
            <Text style={styles.total}>Total Pago: R${totalPago}</Text>
            <TouchableOpacity style={styles.button} onPress={handleShareWhatsapp}>
                <FontAwesome name="whatsapp" size={22} color="#fff" style={{ marginRight: 8 }} />
                <Text style={styles.buttonText}>Compartilhar</Text>
            </TouchableOpacity>
            {/* Modal de edição */}
            {editModal && (
                <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.3)', justifyContent: 'center', alignItems: 'center', zIndex: 10 }}>
                    <View style={{ backgroundColor: '#fff', borderRadius: 10, padding: 22, width: '85%' }}>
                        <Text style={{ fontWeight: 'bold', fontSize: 18, marginBottom: 10 }}>Editar Contribuição</Text>
                        <Text style={{ marginBottom: 4 }}>Valor Pago</Text>
                        <TextInput
                            style={{ borderWidth: 1, borderColor: '#ccc', borderRadius: 5, padding: 8, marginBottom: 10 }}
                            keyboardType="numeric"
                            value={editValor}
                            onChangeText={setEditValor}
                        />
                        <Text style={{ marginBottom: 4 }}>Data do Pagamento</Text>
                        <TouchableOpacity onPress={() => setShowDate(true)}>
                            <TextInput
                                style={{ borderWidth: 1, borderColor: '#ccc', borderRadius: 5, padding: 8, marginBottom: 10 }}
                                value={formatarData(editData)}
                                editable={false}
                            />
                        </TouchableOpacity>
                        {showDate && (
                            <DateTimePicker
                                value={editData ? new Date(editData) : new Date()}
                                mode="date"
                                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                                onChange={(e, date) => {
                                    setShowDate(false);
                                    if (date) setEditData(date.toISOString().slice(0, 10));
                                }}
                            />
                        )}
                        <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 12 }}>
                            <TouchableOpacity onPress={() => setEditModal(false)} style={{ padding: 10 }}>
                                <Text style={{ color: '#e53935', fontWeight: 'bold' }}>Cancelar</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={async () => {
                                    // Edita apenas a última contribuição paga do contribuinte
                                    let ultimaIndex = -1;
                                    contribuicoes.forEach((c, idx) => {
                                        if (c.nome === editNome && c.pago) ultimaIndex = idx;
                                    });
                                    if (ultimaIndex === -1) return setEditModal(false);
                                    const novas = [...contribuicoes];
                                    novas[ultimaIndex] = {
                                        ...novas[ultimaIndex],
                                        valorMensal: editValor,
                                        dataPagamento: editData
                                    };
                                    setContribuicoes(novas);
                                    await AsyncStorage.setItem('contribuicoes', JSON.stringify(novas));
                                    setEditModal(false);
                                }}
                                style={{ padding: 10 }}
                            >
                                <Text style={{ color: '#388e3c', fontWeight: 'bold' }}>Salvar</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff', padding: 18 },
    title: { fontSize: 26, fontWeight: 'bold', color: '#f8bf2c', marginBottom: 10, textAlign: 'center' },
    card: { backgroundColor: '#f7f7f7', borderRadius: 8, padding: 12, marginBottom: 10, elevation: 1 },
    cardTitle: { fontWeight: 'bold', fontSize: 16, marginBottom: 2, color: '#f8bf2c' },
    total: { fontSize: 18, fontWeight: 'bold', color: '#388e3c', textAlign: 'center', marginVertical: 10 },
    button: { backgroundColor: '#25d366', borderRadius: 5, paddingVertical: 12, paddingHorizontal: 18, marginTop: 12, alignItems: 'center', marginBottom: 32 },
    buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
    actionButton: { flexDirection: 'row', alignItems: 'center', borderRadius: 5, paddingVertical: 6, paddingHorizontal: 12, marginRight: 8 },
    actionText: { marginLeft: 6, fontWeight: 'bold', color: '#fff' },
});
