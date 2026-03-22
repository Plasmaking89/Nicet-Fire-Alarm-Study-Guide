 import React from 'react';
import React, { useState, useMemo } from 'react';

import {


 View, Text, ScrollView, TouchableOpacity,

  StyleSheet, SafeAreaView,

} from 'react-native';

import { Colors, Font } from '../Theme';

import { PRACTICE_QUESTIONS } from '../data/StudyData';



const FILTERS = ['All','L1','L2','Basic','Intermediate','Advanced'];



export default function QuizScreen() {

  const [filter, setFilter]   = useState('All');

  const [answers, setAnswers] = useState({});

  const [revealed, setRevealed] = useState({});



  const questions = useMemo(() => {

    if (filter === 'All') return PRACTICE_QUESTIONS;

    if (filter === 'L1')  return PRACTICE_QUESTIONS.filter(q => q.level === 'L1' || q.level === 'both');

    if (filter === 'L2')  return PRACTICE_QUESTIONS.filter(q => q.level === 'L2' || q.level === 'both');

    return PRACTICE_QUESTIONS.filter(q => q.difficulty === filter);

  }, [filter]);



  const attempted = Object.keys(revealed).length;

  const score = Object.keys(revealed).filter(id => {

    const q = PRACTICE_QUESTIONS.find(x => x.id === id);

    return q && answers[id] === q.answer;

  }).length;



  const diffColor = d => d === 'Basic' ? Colors.correct : d === 'Intermediate' ? Colors.orange : Colors.wrong;

  const levelColor = l => l === 'L1' ? Colors.orange : l === 'L2' ? Colors.blue : Colors.purple;



  return (

    <SafeAreaView style={s.safe}>

      <ScrollView style={s.scroll} contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>



        <Text style={s.pageTitle}>✏️ Practice Quiz</Text>

        <Text style={s.pageSub}>{questions.length} questions · Every answer cites the exact code reference</Text>



        {/* Score */}

        {attempted > 0 && (

          <View style={s.scoreBar}>

            <Text style={s.scoreText}>Score: </Text>

            <Text style={[s.scoreNum, { color: score / attempted >= 0.7 ? Colors.correct : Colors.wrong }]}>

              {score} / {attempted}

            </Text>

            <Text style={s.scoreText}>  ({Math.round((score / attempted) * 100)}%)</Text>

          </View>

        )}



        {/* Filter pills */}

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.filterRow} contentContainerStyle={{ gap:8, paddingRight:16 }}>

          {FILTERS.map(f => (

            <TouchableOpacity

              key={f}

              onPress={() => setFilter(f)}

              style={[s.filterPill, filter === f && { backgroundColor: Colors.orange + '22', borderColor: Colors.orange }]}

            >

              <Text style={[s.filterText, filter === f && { color: Colors.orange }]}>{f}</Text>

            </TouchableOpacity>

          ))}

        </ScrollView>



        {/* Questions */}

        {questions.map((q, qi) => {

          const chosen = answers[q.id];

          const isRevealed = !!revealed[q.id];

          const isCorrect = chosen === q.answer;



          return (

            <View key={q.id} style={[s.qCard, isRevealed && { borderColor: isCorrect ? Colors.correct : Colors.wrong }]}>



              {/* Tags */}

              <View style={s.tags}>

                <View style={[s.tag, { backgroundColor: Colors.orange + '22' }]}>

                  <Text style={[s.tagText, { color: Colors.orange }]}>Q{qi + 1}</Text>

                </View>

                <View style={[s.tag, { backgroundColor: levelColor(q.level) + '22' }]}>

                  <Text style={[s.tagText, { color: levelColor(q.level) }]}>{q.level}</Text>

                </View>

                <View style={[s.tag, { backgroundColor: diffColor(q.difficulty) + '22' }]}>

                  <Text style={[s.tagText, { color: diffColor(q.difficulty) }]}>{q.difficulty}</Text>

                </View>

                <View style={[s.tag, { backgroundColor: Colors.cardBorder }]}>

                  <Text style={[s.tagText, { color: Colors.textMuted }]}>{q.domain}</Text>

                </View>

              </View>



              {/* Question */}

              <Text style={s.qText}>{q.q}</Text>



              {/* Options */}

              {q.options.map((opt, oi) => {

                let bg = Colors.surface, border = Colors.cardBorder, color = Colors.textSub;

                if (isRevealed) {

                  if (oi === q.answer)                    { bg = Colors.correctBg; border = Colors.correct; color = '#4ade80'; }

                  else if (oi === chosen && !isCorrect)   { bg = Colors.wrongBg;   border = Colors.wrong;   color = '#f87171'; }

                } else if (oi === chosen) {

                  bg = Colors.orange + '22'; border = Colors.orange; color = Colors.orange;

                }

                return (

                  <TouchableOpacity

                    key={oi}

                    disabled={isRevealed}

                    onPress={() => setAnswers(a => ({ ...a, [q.id]: oi }))}

                    style={[s.option, { backgroundColor: bg, borderColor: border }]}

                    activeOpacity={0.7}

                  >

                    <Text style={[s.optLetter, { color: Colors.textMuted }]}>{String.fromCharCode(65 + oi)}. </Text>

                    <Text style={[s.optText, { color }]}>{opt}</Text>

                  </TouchableOpacity>

                );

              })}



              {/* Check / Explanation */}

              {!isRevealed ? (

                <TouchableOpacity

                  onPress={() => chosen !== undefined && setRevealed(r => ({ ...r, [q.id]: true }))}

                  style={[s.checkBtn, chosen === undefined && s.checkBtnDisabled]}

                  disabled={chosen === undefined}

                  activeOpacity={0.8}

                >

                  <Text style={[s.checkBtnText, chosen === undefined && { color: Colors.textMuted }]}>

                    Check Answer

                  </Text>

                </TouchableOpacity>

              ) : (

                <View style={s.explanation}>

                  <Text style={s.refLabel}>📖 CODE REFERENCE: {q.ref}</Text>

                  <Text style={s.expText}>{q.explanation}</Text>

                </View>

              )}

            </View>

          );

        })}

      </ScrollView>

    </SafeAreaView>

  );

}



const s = StyleSheet.create({

  safe:        { flex:1, backgroundColor: Colors.bg },

  scroll:      { flex:1 },

  content:     { padding:16, paddingBottom:40 },

  pageTitle:   { fontSize:22, fontWeight:'800', color:Colors.text, marginBottom:4 },

  pageSub:     { fontSize:13, color:Colors.textMuted, marginBottom:16 },

  scoreBar:    { flexDirection:'row', alignItems:'center', backgroundColor:Colors.card, borderRadius:10, padding:12, marginBottom:14 },

  scoreText:   { fontSize:14, color:Colors.textMuted },

  scoreNum:    { fontSize:17, fontWeight:'800' },

  filterRow:   { marginBottom:16 },

  filterPill:  { paddingHorizontal:14, paddingVertical:8, borderRadius:20, borderWidth:1, borderColor:Colors.cardBorder, backgroundColor:Colors.card },

  filterText:  { fontSize:13, fontWeight:'700', color:Colors.textMuted, fontFamily:'Menlo' },

  qCard:       { backgroundColor:Colors.card, borderWidth:1, borderColor:Colors.cardBorder, borderRadius:12, padding:16, marginBottom:14 },

  tags:        { flexDirection:'row', flexWrap:'wrap', gap:6, marginBottom:12 },

  tag:         { paddingHorizontal:8, paddingVertical:3, borderRadius:6 },

  tagText:     { fontSize:10, fontWeight:'700', fontFamily:'Menlo' },

  qText:       { fontSize:15, fontWeight:'600', color:Colors.text, lineHeight:22, marginBottom:14 },

  option:      { flexDirection:'row', padding:12, borderRadius:10, borderWidth:1, marginBottom:8 },

  optLetter:   { fontSize:13, fontWeight:'700', fontFamily:'Menlo', marginRight:4 },

  optText:     { fontSize:13, flex:1, lineHeight:20 },

  checkBtn:    { backgroundColor:Colors.orange, borderRadius:10, padding:12, alignItems:'center', marginTop:4 },

  checkBtnDisabled: { backgroundColor:Colors.cardBorder },

  checkBtnText:{ fontSize:14, fontWeight:'800', color:'#000' },

  explanation: { backgroundColor:Colors.surface, borderLeftWidth:3, borderLeftColor:Colors.orange, borderRadius:10, padding:14, marginTop:8 },

  refLabel:    { fontSize:11, fontWeight:'700', color:Colors.orange, fontFamily:'Menlo', marginBottom:6 },

  expText:     { fontSize:13, color:Colors.textSub, lineHeight:20 },

});