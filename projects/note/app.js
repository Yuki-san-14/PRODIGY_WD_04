import React,{ useState, useEffect } from "react";
import { StyleSheet, Text, View, TextInput, Button, FlatList, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';

export default function app() {
    const [notes, setNotes] = useState([]);
    const [noteText, setNoteText] = useState('');

    useEffect(()=>{
        loadNotes();
    }, []);

    
}