import React from 'react'; 
import React, { useState } from 'react';

import {

 
View, Text, ScrollView, TouchableOpacity,

  StyleSheet, SafeAreaView, Linking,

} from 'react-native';

import { Colors } from '../Theme';

import { ALLOWED_REFS } from '../data/StudyData';



const LEVEL_OPTS = [['both','Both Levels'], ['L1','Level I'], ['L2','Level II']];



export default function RefsScreen() {

  const [level, setLevel] = useState('both');

  const levels = level === 'both' ? [['L1', ALLOWED_REFS.L1], ['L2', ALLOWED_REFS.L2]]

                                  : [[level, ALLOWED_REFS[level]]];



  return (

    <SafeAreaView style={s.safe}>

      <ScrollView style={s.scroll} contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>

        <Text style={s.pageTitle}>📚 Allowed Books</Text>

        <Text style={s.pageSub}>Exact references permitted at the Pearson VUE test center</Text>



        {/* Warning banner */}

        <View style={s.warnBox}>

          <Text style={s.warnTitle}>⚠️ READ BEFORE YOUR EXAM</Text>

          <Text style={s.warnText}>

            NICET exams are at Pearson VUE test centers. NFPA 72 and NFPA 70 are also available ON-SCREEN as searchable PDFs during the exam — you don't have to bring them, but most candidates do for faster tabbed lookup.

          </Text>

          <Text style={s.warnSrc}>Source: NICET Official Reference Lists — March 25, 2024</Text>

        </View>



        {/* Level filter */}

        <View style={s.levelRow}>

          {LEVEL_OPTS.map(([v, l]) => (

            <TouchableOpacity

              key={v}

              onPress={() => setLevel(v)}

              style={[s.levelBtn, level === v && s.levelBtnActive]}

              activeOpacity={0.8}

            >

              <Text style={[s.levelBtnText, level === v && { color: Colors.orange }]}>{l}</Text>

            </TouchableOpacity>

          ))}

        </View>



        {levels.map(([lv, refs]) => {

          const lc = lv === 'L1' ? Colors.orange : Colors.blue;

          return (

            <View key={lv} style={s.section}>

              <View style={[s.lvHeader, { borderColor: lc, backgroundColor: lc + '18' }]}>

                <Text style={[s.lvTitle, { color: lc }]}>{lv === 'L1' ? 'Level I' : 'Level II'}</Text>

                <Text style={s.lvDetail}>{lv === 'L1' ? '85 questions · 110 min' : '110 questions · 155 min'}</Text>

              </View>



              {/* Allowed */}

              <Text style={s.sectionLabel}>✅ ALLOWED IN THE TEST CENTER</Text>

              {refs.allowed.map(book => (

                <View key={book.num} style={[s.bookCard, { borderColor: Colors.correct + '55' }]}>

                  <View style={s.bookTop}>

                    <View style={[s.bookNum, { backgroundColor: lc + '22', borderColor: lc }]}>

                      <Text style={[s.bookNumText, { color: lc }]}>{book.num}</Text>

                    </View>

                    <View style={{ flex:1 }}>

                      <Text style={s.bookTitle}>{book.title}</Text>

                      <View style={s.bookBadges}>

                        <View style={s.edBadge}>

                          <Text style={s.edBadgeText}>Edition: {book.edition}</Text>

                        </View>

                        {book.onscreen && (

                          <View style={[s.edBadge, { backgroundColor: Colors.blue + '22' }]}>

                            <Text style={[s.edBadgeText, { color: Colors.blue }]}>💻 On-screen PDF</Text>

                          </View>

                        )}

                      </View>

                      {book.publisher && <Text style={s.bookPub}>{book.publisher}</Text>}

                    </View>

                  </View>

                  <Text style={s.bookNote}>{book.note}</Text>

                  <TouchableOpacity

                    onPress={() => Linking.openURL(book.buy)}

                    style={s.buyBtn}

                    activeOpacity={0.8}

                  >

                    <Text style={s.buyBtnText}>Buy / View →</Text>

                  </TouchableOpacity>

                </View>

              ))}



              {/* Rules */}

              <View style={s.rulesBox}>

                <Text style={s.rulesTitle}>📋 BOOK RULES FOR THE TEST CENTER</Text>

                {refs.rules.map((rule, i) => {

                  const isNo = rule.toLowerCase().includes('not') || rule.toLowerCase().includes('prohibited');

                  return (

                    <View key={i} style={s.ruleRow}>

                      <Text style={s.ruleEmoji}>{isNo ? '🚫' : '✅'}</Text>

                      <Text style={[s.ruleText, isNo && { color: '#fca5a5' }]}>{rule}</Text>

                    </View>

                  );

                })}

              </View>



              {/* Not allowed */}

              <Text style={[s.sectionLabel, { color: '#f87171' }]}>🚫 NOT PERMITTED IN THE TEST CENTER</Text>

              {refs.notAllowed.map((book, i) => (

                <View key={i} style={s.noBook}>

                  <Text style={s.noBookEmoji}>🚫</Text>

                  <View style={{ flex:1 }}>

                    <Text style={s.noBookTitle}>{book.title}</Text>

                    <Text style={s.noBookNote}>{book.note}</Text>

                  </View>

                </View>

              ))}

            </View>

          );

        })}



        {/* Pro tips */}

        <View style={s.tipsBox}>

          <Text style={s.tipsTitle}>💡 PRO TIPS FROM EXPERIENCED CANDIDATES</Text>

          {[

            'Tab your books BEFORE the exam — permanent adhesive tabs on every NFPA 72 chapter and NFPA 70 Article 760.',

            'The on-screen NFPA PDFs are searchable with the find tool. Practice using both the physical book and the on-screen version.',

            'Highlight Table 14.4.2.2 (ITM frequencies), Table 18.5.4.3.1(a) (strobe cd), and pathway class tables in NFPA 72.',

            'Do NOT write any notes in your books — annotated books may be confiscated. Highlighting only.',

            'Level II: The IBC is NOT on-screen — bring a physical copy if you want to reference it.',

            'Buy the exact listed editions. Other editions are allowed at your own risk.',

          ].map((tip, i) => (

            <View key={i} style={s.tipRow}>

              <Text style={s.tipNum}>{i + 1}.</Text>

              <Text style={s.tipText}>{tip}</Text>

            </View>

          ))}

        </View>

      </ScrollView>

    </SafeAreaView>

  );

}



const s = StyleSheet.create({

  safe:         { flex:1, backgroundColor: Colors.bg },

  scroll:       { flex:1 },

  content:      { padding:16, paddingBottom:40 },

  pageTitle:    { fontSize:22, fontWeight:'800', color:Colors.text, marginBottom:4 },

  pageSub:      { fontSize:13, color:Colors.textMuted, marginBottom:16 },

  warnBox:      { backgroundColor:'#92400e22', borderWidth:2, borderColor:'#eab308', borderRadius:14, padding:16, marginBottom:20 },

  warnTitle:    { fontSize:14, fontWeight:'800', color:'#eab308', marginBottom:8 },

  warnText:     { fontSize:13, color:'#e2e8f0', lineHeight:20, marginBottom:6 },

  warnSrc:      { fontSize:10, color:Colors.textMuted, fontFamily:'Menlo' },

  levelRow:     { flexDirection:'row', gap:8, marginBottom:20 },

  levelBtn:     { flex:1, backgroundColor:Colors.card, borderWidth:2, borderColor:Colors.cardBorder, borderRadius:12, paddingVertical:12, alignItems:'center' },

  levelBtnActive:{ borderColor:Colors.orange, backgroundColor: Colors.orange + '22' },

  levelBtnText: { fontSize:13, fontWeight:'700', color:Colors.textMuted },

  section:      { marginBottom:24 },

  lvHeader:     { flexDirection:'row', alignItems:'center', gap:12, borderWidth:2, borderRadius:10, padding:12, marginBottom:16 },

  lvTitle:      { fontSize:16, fontWeight:'800' },

  lvDetail:     { fontSize:13, color:Colors.textMuted },

  sectionLabel: { fontSize:11, color:'#4ade80', fontFamily:'Menlo', letterSpacing:1, marginBottom:10 },

  bookCard:     { backgroundColor:Colors.card, borderWidth:2, borderRadius:12, padding:14, marginBottom:10 },

  bookTop:      { flexDirection:'row', gap:10, marginBottom:8 },

  bookNum:      { width:28, height:28, borderRadius:14, borderWidth:2, alignItems:'center', justifyContent:'center', flexShrink:0 },

  bookNumText:  { fontSize:12, fontWeight:'800', fontFamily:'Menlo' },

  bookTitle:    { fontSize:14, fontWeight:'800', color:Colors.text, marginBottom:6, flex:1 },

  bookBadges:   { flexDirection:'row', gap:6, flexWrap:'wrap', marginBottom:4 },

  edBadge:      { backgroundColor: Colors.orange + '22', paddingHorizontal:8, paddingVertical:3, borderRadius:6 },

  edBadgeText:  { fontSize:11, fontWeight:'700', color:Colors.orange, fontFamily:'Menlo' },

  bookPub:      { fontSize:11, color:Colors.textMuted },

  bookNote:     { fontSize:13, color:Colors.textSub, lineHeight:19, marginBottom:10 },

  buyBtn:       { backgroundColor: Colors.correct + '22', borderWidth:1, borderColor: Colors.correct + '66', borderRadius:8, paddingVertical:8, alignItems:'center' },

  buyBtnText:   { fontSize:12, fontWeight:'700', color:'#4ade80', fontFamily:'Menlo' },

  rulesBox:     { backgroundColor:Colors.surface, borderRadius:12, padding:14, marginBottom:16 },

  rulesTitle:   { fontSize:11, fontWeight:'700', color:'#eab308', fontFamily:'Menlo', letterSpacing:1, marginBottom:12 },

  ruleRow:      { flexDirection:'row', gap:8, alignItems:'flex-start', marginBottom:8 },

  ruleEmoji:    { fontSize:14 },

  ruleText:     { fontSize:13, color:Colors.textSub, lineHeight:19, flex:1 },

  noBook:       { backgroundColor:'#1a0f0f', borderWidth:1, borderColor:'#dc262633', borderRadius:10, padding:12, flexDirection:'row', gap:10, marginBottom:6 },

  noBookEmoji:  { fontSize:16 },

  noBookTitle:  { fontSize:13, fontWeight:'700', color:'#fca5a5', marginBottom:2 },

  noBookNote:   { fontSize:11, color:Colors.textMuted, lineHeight:17 },

  tipsBox:      { backgroundColor:Colors.surface, borderWidth:1, borderColor: Colors.blue + '44', borderRadius:12, padding:16, marginTop:8 },

  tipsTitle:    { fontSize:12, fontWeight:'700', color:'#60a5fa', marginBottom:12 },

  tipRow:       { flexDirection:'row', gap:8, alignItems:'flex-start', marginBottom:10 },

  tipNum:       { fontSize:13, fontWeight:'700', color:'#eab308', fontFamily:'Menlo', width:18 },

  tipText:      { fontSize:13, color:Colors.textSub, lineHeight:19, flex:1 },

});