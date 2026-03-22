mport React from 'react';
import React, { useState } from 'react';

import {

  View, Text, ScrollView, TouchableOpacity,

  StyleSheet, SafeAreaView,

} from 'react-native';

import { Colors } from '../Theme';

import { REFERENCE_TABLES } from '../data/StudyData';



function RefTable({ table, index }) {

  const [open, setOpen] = useState(false);

  return (

    <View style={s.tableCard}>

      <TouchableOpacity onPress={() => setOpen(o => !o)} activeOpacity={0.85} style={s.tableHeader}>

        <View style={{ flex:1 }}>

          <Text style={s.tableTitle}>{table.title}</Text>

          <Text style={s.tableRef}>{table.ref}</Text>

        </View>

        <Text style={s.chevron}>{open ? '▲' : '▼'}</Text>

      </TouchableOpacity>



      {open && (

        <View style={s.tableBody}>

          {table.note ? <Text style={s.tableNote}>{table.note}</Text> : null}

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>

            <View>

              {/* Header row */}

              <View style={s.tableRow}>

                {table.headers.map((h, i) => (

                  <View key={i} style={[s.tableCell, s.tableHeaderCell, { minWidth: i === 0 ? 160 : 140 }]}>

                    <Text style={s.tableHeaderText}>{h}</Text>

                  </View>

                ))}

              </View>

              {/* Data rows */}

              {table.rows.map((row, ri) => (

                <View key={ri} style={[s.tableRow, ri % 2 === 0 && s.tableRowAlt]}>

                  {row.map((cell, ci) => (

                    <View key={ci} style={[s.tableCell, { minWidth: ci === 0 ? 160 : 140 }]}>

                      <Text style={[s.tableCellText, ci === 0 && { color: Colors.text, fontWeight:'600' }]}>{cell}</Text>

                    </View>

                  ))}

                </View>

              ))}

            </View>

          </ScrollView>

        </View>

      )}

    </View>

  );

}



export default function TablesScreen() {

  return (

    <SafeAreaView style={s.safe}>

      <ScrollView style={s.scroll} contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>

        <Text style={s.pageTitle}>📊 Reference Tables</Text>

        <Text style={s.pageSub}>Critical NFPA 72 values — tap any table to expand</Text>

        {REFERENCE_TABLES.map((t, i) => <RefTable key={i} table={t} index={i} />)}

      </ScrollView>

    </SafeAreaView>

  );

}



const s = StyleSheet.create({

  safe:           { flex:1, backgroundColor: Colors.bg },

  scroll:         { flex:1 },

  content:        { padding:16, paddingBottom:40 },

  pageTitle:      { fontSize:22, fontWeight:'800', color:Colors.text, marginBottom:4 },

  pageSub:        { fontSize:13, color:Colors.textMuted, marginBottom:16 },

  tableCard:      { backgroundColor:Colors.card, borderWidth:1, borderColor:Colors.cardBorder, borderRadius:12, marginBottom:10, overflow:'hidden' },

  tableHeader:    { flexDirection:'row', justifyContent:'space-between', alignItems:'center', padding:14 },

  tableTitle:     { fontSize:14, fontWeight:'700', color:Colors.text, marginBottom:3 },

  tableRef:       { fontSize:11, color:Colors.orange, fontFamily:'Menlo' },

  chevron:        { fontSize:13, color:Colors.textMuted, marginLeft:8 },

  tableBody:      { borderTopWidth:1, borderTopColor:Colors.cardBorder },

  tableNote:      { fontSize:12, color:Colors.textMuted, fontStyle:'italic', padding:10, paddingBottom:4 },

  tableRow:       { flexDirection:'row' },

  tableRowAlt:    { backgroundColor: Colors.surface },

  tableHeaderCell:{ backgroundColor: Colors.bg },

  tableCell:      { padding:10, borderRightWidth:1, borderBottomWidth:1, borderColor:Colors.cardBorder },

  tableHeaderText:{ fontSize:11, fontWeight:'700', color:Colors.orange, fontFamily:'Menlo', textTransform:'uppercase' },

  tableCellText:  { fontSize:12, color:Colors.textSub, lineHeight:18 },

});