import React from 'react';

import React, { useState } from 'react';

import {

  View, Text, ScrollView, TouchableOpacity,

  StyleSheet, SafeAreaView,

} from 'react-native';

import { Colors } from '../Theme';

import { CONTENT_OUTLINE } from '../data/StudyData';



export default function OutlineScreen() {

  const [level, setLevel] = useState('both');

  const levels = level === 'both'

    ? [['L1', CONTENT_OUTLINE.L1], ['L2', CONTENT_OUTLINE.L2]]

    : [[level, CONTENT_OUTLINE[level]]];



  return (

    <SafeAreaView style={s.safe}>

      <ScrollView style={s.scroll} contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>

        <Text style={s.pageTitle}>📋 Exam Content Outline</Text>

        <Text style={s.pageSub}>Official NICET task domains — updated March 25, 2024</Text>



        <View style={s.levelRow}>

          {[['both','Both'],['L1','Level I'],['L2','Level II']].map(([v,l]) => (

            <TouchableOpacity key={v} onPress={() => setLevel(v)}

              style={[s.levelBtn, level===v && s.levelBtnActive]} activeOpacity={0.8}>

              <Text style={[s.levelBtnText, level===v && {color:Colors.orange}]}>{l}</Text>

            </TouchableOpacity>

          ))}

        </View>



        {levels.map(([lv, domains]) => {

          const lc = lv==='L1' ? Colors.orange : Colors.blue;

          return (

            <View key={lv} style={s.section}>

              <View style={[s.lvHeader, {borderColor:lc, backgroundColor:lc+'18'}]}>

                <Text style={[s.lvTitle,{color:lc}]}>{lv==='L1'?'Level I':'Level II'}</Text>

                <Text style={s.lvDetail}>{lv==='L1'?'85 questions · 110 min · $230':'110 questions · 155 min · $310'}</Text>

              </View>

              {domains.map(domain => (

                <View key={domain.domain} style={[s.domainCard,{borderColor:domain.color+'44'}]}>

                  <View style={[s.domainHeader,{backgroundColor:domain.color+'18',borderBottomColor:domain.color+'33'}]}>

                    <Text style={s.domainTitle}>{domain.domain}</Text>

                    <View style={[s.pctBadge,{backgroundColor:domain.color+'33',borderColor:domain.color}]}>

                      <Text style={[s.pctText,{color:domain.color}]}>{domain.pct}</Text>

                    </View>

                  </View>

                  {domain.tasks.map(task => (

                    <View key={task.id} style={s.taskRow}>

                      <Text style={[s.taskId,{color:domain.color}]}>{task.id}</Text>

                      <View style={{flex:1}}>

                        <Text style={s.taskDesc}>{task.desc}</Text>

                        <Text style={s.taskRef}>{task.refs.join(' · ')}</Text>

                      </View>

                    </View>

                  ))}

                </View>

              ))}

            </View>

          );

        })}

      </ScrollView>

    </SafeAreaView>

  );

}



const s = StyleSheet.create({

  safe:         {flex:1,backgroundColor:Colors.bg},

  scroll:       {flex:1},

  content:      {padding:16,paddingBottom:40},

  pageTitle:    {fontSize:22,fontWeight:'800',color:Colors.text,marginBottom:4},

  pageSub:      {fontSize:13,color:Colors.textMuted,marginBottom:16},

  levelRow:     {flexDirection:'row',gap:8,marginBottom:20},

  levelBtn:     {flex:1,backgroundColor:Colors.card,borderWidth:2,borderColor:Colors.cardBorder,borderRadius:12,paddingVertical:12,alignItems:'center'},

  levelBtnActive:{borderColor:Colors.orange,backgroundColor:Colors.orange+'22'},

  levelBtnText: {fontSize:13,fontWeight:'700',color:Colors.textMuted},

  section:      {marginBottom:24},

  lvHeader:     {flexDirection:'row',alignItems:'center',gap:12,borderWidth:2,borderRadius:10,padding:12,marginBottom:14},

  lvTitle:      {fontSize:16,fontWeight:'800'},

  lvDetail:     {fontSize:13,color:Colors.textMuted},

  domainCard:   {backgroundColor:Colors.card,borderWidth:2,borderRadius:12,overflow:'hidden',marginBottom:12},

  domainHeader: {flexDirection:'row',justifyContent:'space-between',alignItems:'center',padding:14,borderBottomWidth:1},

  domainTitle:  {fontSize:15,fontWeight:'800',color:Colors.text},

  pctBadge:     {paddingHorizontal:12,paddingVertical:4,borderRadius:20,borderWidth:1},

  pctText:      {fontSize:13,fontWeight:'800',fontFamily:'Menlo'},

  taskRow:      {flexDirection:'row',gap:12,padding:14,borderBottomWidth:1,borderBottomColor:Colors.cardBorder},

  taskId:       {fontSize:13,fontFamily:'Menlo',fontWeight:'700',width:48,marginTop:1},

  taskDesc:     {fontSize:13,color:Colors.text,lineHeight:19,marginBottom:4},

  taskRef:      {fontSize:11,color:Colors.textMuted,fontFamily:'Menlo'},

});