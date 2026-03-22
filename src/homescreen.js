import React from 'react';
import {

  View, Text, ScrollView, TouchableOpacity,

  StyleSheet, SafeAreaView, StatusBar,

} from 'react-native';

import { Colors, Font } from '../Theme';



const SECTIONS = [

  { id:'outline', label:'Exam Outline',    emoji:'📋', desc:'Official NICET task domains & weights',     color: Colors.orange },

  { id:'refs',    label:'Allowed Books',   emoji:'📚', desc:'Exact books you can bring to the test',     color: Colors.yellow },

  { id:'study',   label:'Study Guide',     emoji:'📖', desc:'16 topics — definitions, rules, code refs', color: Colors.blue   },

  { id:'flash',   label:'Flashcards',      emoji:'🃏', desc:'42 cards across 3 decks — tap to flip',     color: Colors.purple },

  { id:'quiz',    label:'Practice Quiz',   emoji:'✏️', desc:'150 questions with code references',        color: Colors.green  },

  { id:'tables',  label:'Ref Tables',      emoji:'📊', desc:'Strobe cd, ITM freq, pathway classes',      color: Colors.red    },

];



const EXAM_CARDS = [

  { label:'Level I',  color:Colors.orange, q:85,  min:110, exp:'6 months',  fee:'$230' },

  { label:'Level II', color:Colors.blue,   q:110, min:155, exp:'24 months', fee:'$310' },

];



export default function HomeScreen({ navigation }) {

  return (

    <SafeAreaView style={s.safe}>

      <StatusBar barStyle="light-content" />

      <ScrollView style={s.scroll} contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>



        {/* Header */}

        <View style={s.header}>

          <Text style={s.flame}>🔥</Text>

          <View>

            <Text style={s.title}><Text style={{ color: Colors.orange }}>NICET</Text> Fire Alarm</Text>

            <Text style={s.sub}>LEVEL I & II · NFPA 72 2022 · EXAM PREP</Text>

          </View>

        </View>



        {/* Exam snapshot cards */}

        <View style={s.examRow}>

          {EXAM_CARDS.map(info => (

            <View key={info.label} style={[s.examCard, { borderColor: info.color + '66' }]}>

              <Text style={[s.examLabel, { color: info.color }]}>{info.label}</Text>

              <View style={s.examGrid}>

                {[['Questions', String(info.q)], ['Minutes', String(info.min)],

                  ['Experience', info.exp], ['Exam Fee', info.fee]].map(([k, v]) => (

                  <View key={k} style={s.examStat}>

                    <Text style={s.examStatKey}>{k.toUpperCase()}</Text>

                    <Text style={s.examStatVal}>{v}</Text>

                  </View>

                ))}

              </View>

            </View>

          ))}

        </View>



        {/* Section label */}

        <Text style={s.sectionLabel}>CHOOSE A STUDY SECTION</Text>



        {/* Big nav tiles */}

        <View style={s.tileGrid}>

          {SECTIONS.map(sec => (

            <TouchableOpacity

              key={sec.id}

              style={[s.tile, { borderColor: sec.color + '55' }]}

              onPress={() => navigation.navigate(sec.id)}

              activeOpacity={0.75}

            >

              <Text style={s.tileEmoji}>{sec.emoji}</Text>

              <Text style={s.tileTitle}>{sec.label}</Text>

              <Text style={s.tileDesc}>{sec.desc}</Text>

              <View style={[s.tileBtn, { backgroundColor: sec.color + '22', borderColor: sec.color + '66' }]}>

                <Text style={[s.tileBtnText, { color: sec.color }]}>OPEN →</Text>

              </View>

            </TouchableOpacity>

          ))}

        </View>



        {/* References bar */}

        <View style={s.refBox}>

          <Text style={s.refTitle}>📚 KEY EXAM REFERENCES</Text>

          {[

            { r:'NFPA 72 (2022)',  n:'Primary — all topics',    c:Colors.orange },

            { r:'NFPA 70 Art.760',n:'Fire alarm wiring',        c:Colors.blue   },

            { r:'IBC (2021)',      n:'Level II — occupancy',     c:Colors.purple },

            { r:'NFPA 101 (2021)',n:'Life Safety Code',          c:Colors.green  },

            { r:'NFPA 25 (2020)', n:'Water-based ITM',           c:Colors.green  },

            { r:'ASME A17.1',     n:'Elevator recall',           c:Colors.red    },

          ].map(r => (

            <View key={r.r} style={[s.refRow, { borderLeftColor: r.c }]}>

              <Text style={s.refName}>{r.r}</Text>

              <Text style={s.refNote}>{r.n}</Text>

            </View>

          ))}

        </View>



        <Text style={s.footer}>

          Based on NICET Official Content Outlines (2024) · NFPA 72 (2022){'\n'}

          Not affiliated with NICET or NFPA · verify at nicet.org

        </Text>

      </ScrollView>

    </SafeAreaView>

  );

}



const s = StyleSheet.create({

  safe:         { flex:1, backgroundColor: Colors.bg },

  scroll:       { flex:1 },

  content:      { padding:16, paddingBottom:40 },

  header:       { flexDirection:'row', alignItems:'center', gap:12, marginBottom:20 },

  flame:        { fontSize:38, marginRight:4 },

  title:        { fontSize:22, fontWeight:'800', color:Colors.text },

  sub:          { fontSize:10, color:Colors.textMuted, fontFamily:'Menlo', letterSpacing:1, marginTop:2 },

  examRow:      { flexDirection:'row', gap:10, marginBottom:24 },

  examCard:     { flex:1, backgroundColor:Colors.card, borderWidth:2, borderRadius:14, padding:14 },

  examLabel:    { fontSize:17, fontWeight:'800', marginBottom:10 },

  examGrid:     { flexDirection:'row', flexWrap:'wrap', gap:6 },

  examStat:     { width:'46%', backgroundColor:Colors.surface, borderRadius:8, padding:8 },

  examStatKey:  { fontSize:9, color:Colors.textMuted, fontFamily:'Menlo', marginBottom:2 },

  examStatVal:  { fontSize:13, fontWeight:'800', color:Colors.text },

  sectionLabel: { fontSize:11, color:Colors.textMuted, fontFamily:'Menlo', letterSpacing:2, marginBottom:12 },

  tileGrid:     { flexDirection:'row', flexWrap:'wrap', gap:12, marginBottom:24 },

  tile:         { width:'47%', backgroundColor:Colors.card, borderWidth:2, borderRadius:16, padding:16 },

  tileEmoji:    { fontSize:32, marginBottom:10 },

  tileTitle:    { fontSize:15, fontWeight:'800', color:Colors.text, marginBottom:4 },

  tileDesc:     { fontSize:11, color:Colors.textMuted, lineHeight:16, marginBottom:12 },

  tileBtn:      { borderWidth:1, borderRadius:8, paddingVertical:6, alignItems:'center' },

  tileBtnText:  { fontSize:11, fontWeight:'700', fontFamily:'Menlo' },

  refBox:       { backgroundColor:Colors.card, borderRadius:12, padding:16, marginBottom:20 },

  refTitle:     { fontSize:12, fontWeight:'700', color:Colors.orange, marginBottom:12 },

  refRow:       { backgroundColor:Colors.surface, borderLeftWidth:3, borderRadius:8, padding:10, marginBottom:6 },

  refName:      { fontSize:12, fontWeight:'700', color:Colors.text, fontFamily:'Menlo' },

  refNote:      { fontSize:11, color:Colors.textMuted, marginTop:2 },

  footer:       { fontSize:10, color:Colors.textMuted, textAlign:'center', lineHeight:16 },

});