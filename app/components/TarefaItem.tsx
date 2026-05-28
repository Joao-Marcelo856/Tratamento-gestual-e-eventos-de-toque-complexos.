import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
// Importação moderna: ReanimatedSwipeable é mais performático que o antigo Swipeable
import ReanimatedSwipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import { Ionicons } from '@expo/vector-icons';
interface Props {
    titulo: string;
    onDelete: () => void;
}
export default function TarefaItem({ titulo, onDelete }: Props) {
    const [completed, setCompleted] = React.useState(false);

    // 1. Definimos o que aparece "atrás" do item ao deslizar para a ESQUERDA
    // O componente chama essa função automaticamente enquanto o usuário arrasta
    const RenderRightActions = () => {
        return (
            <TouchableOpacity style={styles.deleteButton} onPress={onDelete}>
                <Ionicons name="trash-outline" size={24} color="white" />
                <Text style={styles.deleteText}>Excluir</Text>
            </TouchableOpacity>
        );
    };

    const RenderLeftActions = () => {
        return (
            <TouchableOpacity
                style={styles.completeButton}
                onPress={() => setCompleted(!completed)}
            >
                <Text style={styles.completeText}>Concluído</Text>
            </TouchableOpacity>
        );
    };

    return (
        <ReanimatedSwipeable
            renderLeftActions={RenderLeftActions}
            renderRightActions={RenderRightActions}
            friction={2} // Resistência ao deslizar (2 deixa mais "pesado")
            enableTrackpadTwoFingerGesture // Suporte extra para simuladores/tablets
        >
            <View style={styles.container}>
                <Text style={[styles.itemText, completed && styles.completedText]}>
                    {titulo}
                </Text>
                <Ionicons name="reorder-two-outline" size={20} color="#ccc" />
            </View>
        </ReanimatedSwipeable>
    );
}
const styles = StyleSheet.create({
    container: {
        backgroundColor: 'white',
        padding: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',

        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    itemText: { fontSize: 16, color: '#333' },
    deleteButton: {
        backgroundColor: '#ff3b30',
        justifyContent: 'center',
        alignItems: 'center',
        width: 100,
        flexDirection: 'row',
    },
    deleteText: { color: 'white', fontWeight: 'bold', marginLeft: 5 },
    completeButton: {
        backgroundColor: '#34C759',
        justifyContent: 'center',
        alignItems: 'center',
        width: 110,
    },
    completeText: {
        color: 'white',
        fontWeight: 'bold',
    },
    completedText: {
        textDecorationLine: 'line-through',
        color: '#777',
    },
});