import React from 'react';
import React, { useState } from 'react';

import {

  View, Text, ScrollView, TouchableOpacity,

  StyleSheet, SafeAreaView, Animated,

} from 'react-native';

import { Colors } from '../Theme';

import { FLASHCARD_SETS } from '../data/StudyData';



function FlashCard({ card }) {

  const [flipped, setFlipped] = useState(false);

  const anim = useState(new Animated.Value(0))[0];



  function flip() {

    Animated.spring(anim, {

      toValue: flipped ? 0 : 1,

      friction: 8,

      tension: 10,

      useNativeDriver: true,

    }).start();

    setFlipped(f => !f);

  }



  const frontRotate = anim.interpolate({ inputRange:[0,1], outputRange:['0deg','180deg'] });

  const backRotate  = anim.interpolate({ inputRange:[0,1], outputRange:['180deg','360deg'] });



  return (

    <TouchableOpacity onPress={flip} activeOpacity={0.9} style={s.cardWrap}>

      {/* Front */}

      <Animated.View style={[s.card, s.cardFront, { transform:[{ rotateY: frontRotate }] }]}>

        <Text style={s.cardHint}>QUESTION — tap to flip</Text>

        <Text style={s.cardFrontText}>{card.q}</Text>

      </Animated.View>

      {/* Back */}

      <Animated.View style={[s.card, s.cardBack, { transform:[{ rotateY: backRotate }] }]}>

        <Text style={s.cardHint}>ANSWER</Text>

        <Text style={s.cardBackText}>{card.a}</Text>

      </Animated.View>

    </TouchableOpacity>

  );

}



export default function FlashcardScreen() {

  const [deckIdx, setDeckIdx] = useState(0);

  const [cardIdx, setCardIdx] = useState(0);

  const [known, setKnown]     = useState(new Set());



  const deck  = FLASHCARD_SETS[deckIdx];

  const card  = deck.cards[cardIdx];

  const total = deck.cards.length;



  function next() { setCardIdx(i => (i + 1) % total); }

  function prev() { setCardIdx(i => (i - 1 + total) % total); }

  function toggleKnown() {

    setKnown(k => {

      const n = new Set(k);

      n.has(cardIdx) ? n.delete(cardIdx) : n.add(cardIdx);

      return n;

    });

  }



  return (

    <SafeAreaView style={s.safe}>

      <ScrollView style={s.scroll} contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>

        <Text style={s.pageTitle}>🃏 Flashcards</Text>

        <Text style={s.pageSub}>Tap a card to flip · Mark cards you know</Text>



        {/* Deck picker */}

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.deckRow} contentContainerStyle={{ gap:10 }}>

          {FLASHCARD_SETS.map((d, i) => (

            <TouchableOpacity

              key={d.id}

              onPress={() => { setDeckIdx(i); setCardIdx(0); setKnown(new Set()); }}

              style={[s.deckBtn, deckIdx === i && s.deckBtnActive]}

              activeOpacity={0.8}

            >

              <Text style={s.deckEmoji}>🃏</Text>

              <Text style={[s.deckName, deckIdx === i && { color: Colors.purple }]}>{d.title}</Text>

              <Text style={s.deckCount}>{d.cards.length} cards</Text>

              {deckIdx === i && <Text style={s.deckActive}>● ACTIVE</Text>}

            </TouchableOpacity>

          ))}

        </ScrollView>



        {/* Progress */}

        <View style={s.progressRow}>

          <Text style={s.progressText}>

            Card <Text style={{ color: Colors.orange }}>{cardIdx + 1}</Text> / {total}

          </Text>

          <View style={s.progressBadges}>

            <View style={[s.badge, { backgroundColor: Colors.correctBg, borderColor: Colors.correct }]}>

              <Text style={[s.badgeText, { color: '#4ade80' }]}>✓ {known.size}</Text>

            </View>

            <View style={[s.badge, { backgroundColor: Colors.wrongBg, borderColor: Colors.wrong }]}>

              <Text style={[s.badgeText, { color: '#f87171' }]}>⟳ {total - known.size}</Text>

            </View>

          </View>

        </View>



        {/* Progress bar */}

        <View style={s.barBg}>

          <View style={[s.barFill, { width: `${((cardIdx + 1) / total) * 100}%` }]} />

        </View>



        {/* Card */}

        <FlashCard key={`${deckIdx}-${cardIdx}`} card={card} />



        {/* Nav buttons */}

        <View style={s.navRow}>

          <TouchableOpacity onPress={prev} style={s.navBtn} activeOpacity={0.8}>

            <Text style={s.navBtnText}>← Prev</Text>

          </TouchableOpacity>

          <TouchableOpacity

            onPress={toggleKnown}

            style={[s.navBtn, known.has(cardIdx) && s.navBtnKnown]}

            activeOpacity={0.8}

          >

            <Text style={[s.navBtnText, known.has(cardIdx) && { color: '#4ade80' }]}>

              {known.has(cardIdx) ? '✓ Known' : 'Mark Known'}

            </Text>

          </TouchableOpacity>

          <TouchableOpacity onPress={next} style={s.navBtn} activeOpacity={0.8}>

            <Text style={s.navBtnText}>Next →</Text>

          </TouchableOpacity>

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

  deckRow:      { marginBottom:20 },

  deckBtn:      { backgroundColor:Colors.card, borderWidth:2, borderColor:Colors.cardBorder, borderRadius:14, padding:14, minWidth:160 },

  deckBtnActive:{ borderColor:Colors.purple, backgroundColor: Colors.purple + '18' },

  deckEmoji:    { fontSize:24, marginBottom:6 },

  deckName:     { fontSize:14, fontWeight:'800', color:Colors.text, marginBottom:2 },

  deckCount:    { fontSize:12, color:Colors.textMuted },

  deckActive:   { fontSize:11, color:Colors.purple, fontFamily:'Menlo', marginTop:6 },

  progressRow:  { flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginBottom:10 },

  progressText: { fontSize:13, color:Colors.textMuted, fontFamily:'Menlo' },

  progressBadges:{ flexDirection:'row', gap:8 },

  badge:        { paddingHorizontal:10, paddingVertical:4, borderRadius:8, borderWidth:1 },

  badgeText:    { fontSize:12, fontWeight:'700', fontFamily:'Menlo' },

  barBg:        { height:5, backgroundColor:Colors.cardBorder, borderRadius:3, marginBottom:16, overflow:'hidden' },

  barFill:      { height:'100%', backgroundColor:Colors.orange, borderRadius:3 },

  cardWrap:     { height:260, marginBottom:16 },

  card:         { position:'absolute', width:'100%', height:'100%', borderRadius:16, padding:24,

                  justifyContent:'center', alignItems:'center', backfaceVisibility:'hidden' },

  cardFront:    { backgroundColor:Colors.card, borderWidth:2, borderColor:Colors.cardBorder },

  cardBack:     { backgroundColor: Colors.blue + '18', borderWidth:2, borderColor:Colors.blue },

  cardHint:     { fontSize:10, color:Colors.textMuted, fontFamily:'Menlo', letterSpacing:1, marginBottom:14, textAlign:'center' },

  cardFrontText:{ fontSize:15, fontWeight:'600', color:Colors.text, textAlign:'center', lineHeight:22 },

  cardBackText: { fontSize:14, color:'#60a5fa', textAlign:'center', lineHeight:22 },

  navRow:       { flexDirection:'row', gap:10 },

  navBtn:       { flex:1, backgroundColor:Colors.card, borderWidth:1, borderColor:Colors.cardBorder,

                  borderRadius:10, padding:14, alignItems:'center' },

  navBtnKnown:  { backgroundColor: Colors.correctBg, borderColor: Colors.correct },

  navBtnText:   { fontSize:13, fontWeight:'700', color:Colors.textSub, fontFamily:'Menlo' },

});