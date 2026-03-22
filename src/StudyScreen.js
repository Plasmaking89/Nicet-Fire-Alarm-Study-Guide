
import React from 'react';
import React, { useState } from 'react';

import {


  View, Text, ScrollView, TouchableOpacity,

  StyleSheet, SafeAreaView,

} from 'react-native';

import { Colors } from '../Theme';

import { STUDY_TOPICS } from '../data/StudyData';



const LEVEL_OPTS = [['both','All'], ['L1','Level 1'], ['L2','Level 2']];



function TopicCard({ topic }) {

  const [open, setOpen] = useState(false);

  const lc = topic.level === 'L1' ? Colors.orange : topic.level === 'L2' ? Colors.blue : Colors.purple;



  return (

    <TouchableOpacity

      onPress={() => setOpen(o => !o)}

      activeOpacity={0.85}

      style={[s.card, { borderColor: open ? lc + '88' : Colors.cardBorder }]}

    >

      <View style={s.cardHeader}>

        <View style={s.cardHeaderLeft}>

          <Text style={s.cardEmoji}>{topic.icon}</Text>

          <View style={{ flex:1 }}>

            <Text style={s.cardCat}>{topic.category}</Text>

            <Text style={s.cardTitle}>{topic.title}</Text>

          </View>

        </View>

        <View style={s.cardHeaderRight}>

          <View style={[s.levelBadge, { backgroundColor: lc + '22', borderColor: lc + '66' }]}>

            <Text style={[s.levelBadgeText, { color: lc }]}>

              {topic.level === 'both' ? 'L1+L2' : topic.level}

            </Text>

          </View>

          <Text style={s.chevron}>{open ? '▲' : '▼'}</Text>

        </View>

      </View>



      {open && (

        <View style={s.termList}>

          {topic.content.map((item, i) => (

            <View key={i} style={s.termRow}>

              <Text style={[s.termName, { color: lc }]}>{item.term}</Text>

              <Text style={s.termDef}>{item.def}</Text>

            </View>

          ))}

        </View>

      )}

    </TouchableOpacity>

  );

}



export default function StudyScreen() {

  const [level, setLevel] = useState('both');



  const topics = STUDY_TOPICS.filter(t =>

    level === 'both' || t.level === level || t.level === 'both'

  );



  return (

    <SafeAreaView style={s.safe}>

      <ScrollView style={s.scroll} contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>

        <Text style={s.pageTitle}>📖 Study Guide</Text>

        <Text style={s.pageSub}>{topics.length} topic sections — tap any card to expand</Text>



        {/* Level filter */}

        <View style={s.levelRow}>

          {LEVEL_OPTS.map(([v,l]) => (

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



        {topics.map(t => <TopicCard key={t.id} topic={t} />)}

      </ScrollView>

    </SafeAreaView>

  );

}



const s = StyleSheet.create({

  safe:          { flex:1, backgroundColor: Colors.bg },

  scroll:        { flex:1 },

  content:       { padding:16, paddingBottom:40 },

  pageTitle:     { fontSize:22, fontWeight:'800', color:Colors.text, marginBottom:4 },

  pageSub:       { fontSize:13, color:Colors.textMuted, marginBottom:16 },

  levelRow:      { flexDirection:'row', gap:10, marginBottom:16 },

  levelBtn:      { flex:1, backgroundColor:Colors.card, borderWidth:2, borderColor:Colors.cardBorder,

                   borderRadius:12, paddingVertical:12, alignItems:'center' },

  levelBtnActive:{ borderColor:Colors.orange, backgroundColor: Colors.orange + '22' },

  levelBtnText:  { fontSize:13, fontWeight:'700', color:Colors.textMuted },

  card:          { backgroundColor:Colors.card, borderWidth:1, borderRadius:12, padding:14, marginBottom:10 },

  cardHeader:    { flexDirection:'row', justifyContent:'space-between', alignItems:'flex-start' },

  cardHeaderLeft:{ flexDirection:'row', alignItems:'flex-start', gap:10, flex:1 },

  cardEmoji:     { fontSize:22, marginTop:2 },

  cardCat:       { fontSize:10, color:Colors.textMuted, fontFamily:'Menlo', marginBottom:3 },

  cardTitle:     { fontSize:14, fontWeight:'700', color:Colors.text, lineHeight:20 },

  cardHeaderRight:{ flexDirection:'row', alignItems:'center', gap:8, marginLeft:8 },

  levelBadge:    { paddingHorizontal:8, paddingVertical:3, borderRadius:6, borderWidth:1 },

  levelBadgeText:{ fontSize:10, fontWeight:'700', fontFamily:'Menlo' },

  chevron:       { fontSize:12, color:Colors.textMuted },

  termList:      { marginTop:14, gap:8 },

  termRow:       { backgroundColor:Colors.surface, borderRadius:8, padding:12 },

  termName:      { fontSize:12, fontWeight:'700', fontFamily:'Menlo', marginBottom:4 },

  termDef:       { fontSize:13, color:Colors.textSub, lineHeight:19 },

});