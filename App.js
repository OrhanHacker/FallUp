import React, { useMemo, useState } from 'react';
import {
  SafeAreaView, View, Text, TouchableOpacity, ScrollView,
  TextInput, StyleSheet, Alert, StatusBar
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const GOLD = '#D8B66D';
const NAVY = '#0B1426';
const PANEL = '#192740';
const MUTED = '#B5BDCA';

const translations = {
  NL: {
    home:'Home', sports:'Sport', wallet:'Wallet', history:'Transacties', profile:'Profiel',
    welcome:'Welkom bij Fallup', tagline:'Jouw premium sportervaring.',
    balance:'DEMO-SALDO', fictional:'Dit is fictief testgeld.',
    deposit:'Storten', withdraw:'Opnemen', explore:'Ontdek de sportwereld',
    matches:'Voorbeeldwedstrijden', fakeOdds:'Fictieve wedstrijd – geen live evenement',
    betSlip:'Jouw demo-wedformulier', stake:'Demo-inzet (€)', potential:'Potentiële demo-uitbetaling',
    placeBet:'Plaats demo-weddenschap', demoOnly:'Alleen simulatie. Geen echte weddenschap of uitbetaling.',
    depositTitle:'Demo-storting', withdrawTitle:'Demo-opname', amount:'Bedrag in euro',
    simulateDeposit:'Simuleer storting', simulateWithdraw:'Simuleer opname',
    noBank:'Geen bankrekening gekoppeld. Geen echte betalingen.',
    profileTitle:'Mijn profiel', demoUser:'Fallup Demo User', unverified:'Niet geverifieerd – demo',
    responsible:'Verantwoord spelen', budget:'Persoonlijk demo-budget (€)',
    save:'Instellingen opslaan', historyTitle:'Transactiegeschiedenis',
    noHistory:'Je demo-transacties verschijnen hier.', demoTransaction:'Demo-transactie',
    language:'Taal', security:'Beveiliging', personal:'Persoonlijke gegevens',
    invalid:'Vul een geldig bedrag in.', insufficient:'Onvoldoende demo-saldo.',
    depositSuccess:'Demo-storting geslaagd.', withdrawSuccess:'Demo-opname gesimuleerd.',
    betSuccess:'Demo-weddenschap geplaatst.', settingsSaved:'Demo-instellingen bijgewerkt.',
    match:'VOETBAL', league:'Voorbeeldcompetitie', choose:'Selecteer een uitkomst',
    club:'Club Brugge wint', draw:'Gelijkspel', anderlecht:'Anderlecht wint',
    recent:'Meest recent', start:'Startsaldo +€100,00', demo:'DEMO ONLY',
    disclaimer:'FALLUP DEMO · GEEN ECHT GELD · 18+'
  },
  FR: {
    home:'Accueil', sports:'Sports', wallet:'Portefeuille', history:'Transactions', profile:'Profil',
    welcome:'Bienvenue chez Fallup', tagline:'Votre expérience sportive premium.',
    balance:'SOLDE DÉMO', fictional:'Ceci est de l’argent fictif.',
    deposit:'Déposer', withdraw:'Retirer', explore:'Découvrez le sport',
    matches:'Matchs fictifs', fakeOdds:'Match fictif – aucun événement en direct',
    betSlip:'Votre bulletin démo', stake:'Mise démo (€)', potential:'Gain potentiel démo',
    placeBet:'Placer le pari démo', demoOnly:'Simulation uniquement. Aucun vrai pari ou paiement.',
    depositTitle:'Dépôt démo', withdrawTitle:'Retrait démo', amount:'Montant en euros',
    simulateDeposit:'Simuler le dépôt', simulateWithdraw:'Simuler le retrait',
    noBank:'Aucun compte bancaire connecté. Aucun paiement réel.',
    profileTitle:'Mon profil', demoUser:'Utilisateur démo Fallup', unverified:'Non vérifié – démo',
    responsible:'Jeu responsable', budget:'Budget démo personnel (€)',
    save:'Enregistrer les paramètres', historyTitle:'Historique des transactions',
    noHistory:'Vos transactions démo apparaîtront ici.', demoTransaction:'Transaction démo',
    language:'Langue', security:'Sécurité', personal:'Informations personnelles',
    invalid:'Saisissez un montant valide.', insufficient:'Solde démo insuffisant.',
    depositSuccess:'Dépôt démo réussi.', withdrawSuccess:'Retrait démo simulé.',
    betSuccess:'Pari démo enregistré.', settingsSaved:'Paramètres démo mis à jour.',
    match:'FOOTBALL', league:'Compétition fictive', choose:'Choisissez un résultat',
    club:'Victoire Club Brugge', draw:'Match nul', anderlecht:'Victoire Anderlecht',
    recent:'Plus récent', start:'Solde initial +100,00 €', demo:'DÉMO UNIQUEMENT',
    disclaimer:'FALLUP DEMO · AUCUN ARGENT RÉEL · 18+'
  },
  EN: {
    home:'Home', sports:'Sports', wallet:'Wallet', history:'Transactions', profile:'Profile',
    welcome:'Welcome to Fallup', tagline:'Your premium sports experience.',
    balance:'DEMO BALANCE', fictional:'This is fictional test money.',
    deposit:'Deposit', withdraw:'Withdraw', explore:'Explore sports',
    matches:'Sample matches', fakeOdds:'Fictional match – not a live event',
    betSlip:'Your demo bet slip', stake:'Demo stake (€)', potential:'Potential demo payout',
    placeBet:'Place demo bet', demoOnly:'Simulation only. No real wager or payout.',
    depositTitle:'Demo deposit', withdrawTitle:'Demo withdrawal', amount:'Amount in euros',
    simulateDeposit:'Simulate deposit', simulateWithdraw:'Simulate withdrawal',
    noBank:'No bank account connected. No real payments.',
    profileTitle:'My profile', demoUser:'Fallup Demo User', unverified:'Unverified – demo',
    responsible:'Responsible play', budget:'Personal demo budget (€)',
    save:'Save settings', historyTitle:'Transaction history',
    noHistory:'Your demo transactions will appear here.', demoTransaction:'Demo transaction',
    language:'Language', security:'Security', personal:'Personal information',
    invalid:'Enter a valid amount.', insufficient:'Insufficient demo balance.',
    depositSuccess:'Demo deposit successful.', withdrawSuccess:'Demo withdrawal simulated.',
    betSuccess:'Demo bet recorded.', settingsSaved:'Demo settings updated.',
    match:'FOOTBALL', league:'Sample competition', choose:'Choose an outcome',
    club:'Club Brugge wins', draw:'Draw', anderlecht:'Anderlecht wins',
    recent:'Most recent', start:'Starting balance +€100.00', demo:'DEMO ONLY',
    disclaimer:'FALLUP DEMO · NO REAL MONEY · 18+'
  }
};

function ActionButton({ title, onPress, outline=false, style }) {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.button, outline && styles.outlineButton, style]}>
      <Text style={[styles.buttonText, outline && {color:GOLD}]}>{title}</Text>
    </TouchableOpacity>
  );
}

export default function App() {
  const [language, setLanguage] = useState('NL');
  const [screen, setScreen] = useState('home');
  const [balance, setBalance] = useState(100);
  const [amount, setAmount] = useState('25');
  const [stake, setStake] = useState('10');
  const [budget, setBudget] = useState('100');
  const [selection, setSelection] = useState('club');
  const [history, setHistory] = useState([{id:1, label:translations.NL.start}]);
  const [responsible, setResponsible] = useState(false);
  const t = translations[language];

  const outcomes = [
    {id:'club', label:t.club, odds:1.85},
    {id:'draw', label:t.draw, odds:3.40},
    {id:'anderlecht', label:t.anderlecht, odds:2.75}
  ];
  const chosen = outcomes.find(x => x.id === selection) || outcomes[0];
  const payout = useMemo(() => (Number(stake || 0) * chosen.odds), [stake, chosen]);

  const addHistory = label => setHistory(old => [{id:Date.now(), label}, ...old]);
  const notify = message => Alert.alert('Fallup', message);

  const doDeposit = () => {
    const n = Number(amount);
    if (!Number.isFinite(n) || n <= 0 || n > 500) return notify(t.invalid + ' Max €500.');
    setBalance(b => b + n);
    addHistory(`Demo-storting +€${n.toFixed(2)}`);
    notify(t.depositSuccess);
  };
  const doWithdraw = () => {
    const n = Number(amount);
    if (!Number.isFinite(n) || n <= 0) return notify(t.invalid);
    if (n > balance) return notify(t.insufficient);
    setBalance(b => b - n);
    addHistory(`Demo-opname -€${n.toFixed(2)}`);
    notify(t.withdrawSuccess);
  };
  const doBet = () => {
    const n = Number(stake);
    if (!Number.isFinite(n) || n <= 0) return notify(t.invalid);
    if (n > balance) return notify(t.insufficient);
    setBalance(b => b - n);
    addHistory(`Demo-inzet -€${n.toFixed(2)} · ${chosen.label}`);
    notify(t.betSuccess + '\n' + t.demoOnly);
  };

  const Header = () => (
    <View style={styles.header}>
      <View>
        <Text style={styles.brand}>♛ FALLUP</Text>
        <Text style={styles.tagline}>PREMIUM SPORTS EXPERIENCE</Text>
      </View>
      <View style={styles.langRow}>
        {['NL','FR','EN'].map(l => (
          <TouchableOpacity key={l} onPress={() => setLanguage(l)} style={[styles.lang, language===l && styles.langActive]}>
            <Text style={[styles.langText, language===l && {color:NAVY}]}>{l}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const BalanceCard = () => (
    <View style={styles.balanceCard}>
      <View style={styles.rowBetween}>
        <Text style={styles.mutedSmall}>{t.balance}</Text>
        <Text style={styles.demoBadge}>{t.demo}</Text>
      </View>
      <Text style={styles.balance}>€ {balance.toFixed(2)}</Text>
      <Text style={styles.mutedSmall}>{t.fictional}</Text>
      <View style={styles.row}>
        <ActionButton title={t.deposit} onPress={() => setScreen('wallet')} style={{flex:1}} />
        <ActionButton title={t.withdraw} outline onPress={() => setScreen('wallet')} style={{flex:1}} />
      </View>
    </View>
  );

  const renderScreen = () => {
    if (screen === 'home') return (
      <>
        <Text style={styles.heading}>{t.welcome}</Text>
        <Text style={styles.subtitle}>{t.tagline}</Text>
        <View style={styles.hero}>
          <Text style={styles.heroCrown}>♛</Text>
          <Text style={styles.heroTitle}>FALLUP</Text>
          <Text style={styles.heroSub}>SPORTS · PREMIUM · TRUST</Text>
        </View>
        <Text style={styles.sectionTitle}>{t.explore}</Text>
        <View style={styles.row}>
          <ActionButton title={`🏆  ${t.sports}`} onPress={() => setScreen('sports')} style={{flex:1}} />
          <ActionButton title={`◈  ${t.wallet}`} outline onPress={() => setScreen('wallet')} style={{flex:1}} />
        </View>
        <View style={styles.infoCard}>
          <Text style={styles.goldText}>{t.demoOnly}</Text>
          <Text style={styles.muted}>{t.fictional}</Text>
        </View>
      </>
    );

    if (screen === 'sports') return (
      <>
        <Text style={styles.heading}>{t.sports}</Text>
        <Text style={styles.subtitle}>{t.matches} · {t.demo}</Text>
        <View style={styles.card}>
          <Text style={styles.goldText}>{t.match}</Text>
          <Text style={styles.mutedSmall}>{t.league}</Text>
          <View style={styles.matchRow}>
            <Text style={styles.team}>Club Brugge</Text>
            <Text style={styles.vs}>VS</Text>
            <Text style={styles.team}>Anderlecht</Text>
          </View>
          <Text style={styles.mutedSmall}>{t.fakeOdds}</Text>
          <Text style={styles.sectionTitle}>{t.choose}</Text>
          {outcomes.map(o => (
            <TouchableOpacity key={o.id} onPress={() => setSelection(o.id)} style={[styles.outcome, selection===o.id && styles.outcomeSelected]}>
              <Text style={styles.outcomeText}>{o.label}</Text>
              <Text style={styles.odds}>{o.odds.toFixed(2)}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>{t.betSlip}</Text>
          <Text style={styles.goldText}>{chosen.label} · {chosen.odds.toFixed(2)}</Text>
          <Text style={styles.label}>{t.stake}</Text>
          <TextInput value={stake} onChangeText={setStake} keyboardType="decimal-pad" style={styles.input} placeholder="10" placeholderTextColor={MUTED}/>
          <View style={styles.rowBetween}>
            <Text style={styles.muted}>{t.potential}</Text>
            <Text style={styles.goldText}>€ {payout.toFixed(2)}</Text>
          </View>
          <ActionButton title={t.placeBet} onPress={doBet}/>
          <Text style={styles.mutedSmall}>{t.demoOnly}</Text>
        </View>
      </>
    );

    if (screen === 'wallet') return (
      <>
        <Text style={styles.heading}>{t.wallet}</Text>
        <BalanceCard />
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>{t.depositTitle}</Text>
          <Text style={styles.label}>{t.amount}</Text>
          <TextInput value={amount} onChangeText={setAmount} keyboardType="decimal-pad" style={styles.input} placeholder="25" placeholderTextColor={MUTED}/>
          <View style={styles.row}>
            {['10','25','50','100'].map(v => <TouchableOpacity key={v} onPress={() => setAmount(v)} style={styles.quick}><Text style={styles.goldText}>€{v}</Text></TouchableOpacity>)}
          </View>
          <ActionButton title={t.simulateDeposit} onPress={doDeposit}/>
        </View>
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>{t.withdrawTitle}</Text>
          <Text style={styles.label}>{t.amount}</Text>
          <TextInput value={amount} onChangeText={setAmount} keyboardType="decimal-pad" style={styles.input} placeholder="25" placeholderTextColor={MUTED}/>
          <ActionButton title={t.simulateWithdraw} outline onPress={doWithdraw}/>
          <Text style={styles.mutedSmall}>{t.noBank}</Text>
        </View>
      </>
    );

    if (screen === 'history') return (
      <>
        <Text style={styles.heading}>{t.historyTitle}</Text>
        {history.map(item => (
          <View key={item.id} style={styles.historyItem}>
            <Text style={styles.goldText}>◈</Text>
            <Text style={styles.historyText}>{item.label}</Text>
            <Text style={styles.demoBadge}>DEMO</Text>
          </View>
        ))}
      </>
    );

    return (
      <>
        <Text style={styles.heading}>{t.profileTitle}</Text>
        <View style={styles.card}>
          <Text style={styles.avatar}>●</Text>
          <Text style={styles.sectionTitle}>{t.demoUser}</Text>
          <Text style={styles.mutedSmall}>demo@fallup.example</Text>
          <Text style={styles.demoBadge}>{t.unverified}</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>{t.responsible}</Text>
          <Text style={styles.label}>{t.budget}</Text>
          <TextInput value={budget} onChangeText={setBudget} keyboardType="decimal-pad" style={styles.input}/>
          <TouchableOpacity style={styles.checkRow} onPress={() => setResponsible(v => !v)}>
            <Text style={styles.goldText}>{responsible ? '☑' : '□'}</Text>
            <Text style={styles.muted}>{t.responsible}</Text>
          </TouchableOpacity>
          <ActionButton title={t.save} onPress={() => notify(t.settingsSaved)} outline/>
        </View>
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>{t.language}</Text>
          <View style={styles.row}>
            {['NL','FR','EN'].map(l => <ActionButton key={l} title={l} outline={language!==l} onPress={() => setLanguage(l)} style={{flex:1}} />)}
          </View>
          <Text style={styles.mutedSmall}>{t.personal} · {t.security}</Text>
        </View>
      </>
    );
  };

  const tabs = [
    {id:'home', icon:'home-outline', label:t.home},
    {id:'sports', icon:'trophy-outline', label:t.sports},
    {id:'wallet', icon:'wallet-outline', label:t.wallet},
    {id:'history', icon:'receipt-outline', label:t.history},
    {id:'profile', icon:'person-outline', label:t.profile}
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={NAVY}/>
      <Header />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <BalanceCard />
        {renderScreen()}
      </ScrollView>
      <View style={styles.tabBar}>
        {tabs.map(tab => (
          <TouchableOpacity key={tab.id} onPress={() => setScreen(tab.id)} style={styles.tab}>
            <Ionicons name={tab.icon} size={21} color={screen===tab.id ? GOLD : MUTED}/>
            <Text numberOfLines={1} style={[styles.tabLabel, screen===tab.id && {color:GOLD}]}>{tab.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={styles.footer}><Text style={styles.footerText}>{t.disclaimer}</Text></View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:{flex:1,backgroundColor:NAVY},
  header:{paddingHorizontal:18,paddingTop:12,paddingBottom:14,flexDirection:'row',justifyContent:'space-between',alignItems:'center',borderBottomWidth:1,borderBottomColor:'#263650'},
  brand:{fontSize:25,fontWeight:'900',letterSpacing:2,color:GOLD},
  tagline:{fontSize:8,letterSpacing:2,color:MUTED,marginTop:2},
  langRow:{flexDirection:'row',gap:5},
  lang:{paddingVertical:7,paddingHorizontal:9,borderRadius:7,borderWidth:1,borderColor:'#40506A'},
  langActive:{backgroundColor:GOLD,borderColor:GOLD},
  langText:{fontSize:11,fontWeight:'800',color:MUTED},
  content:{padding:16,paddingBottom:24},
  balanceCard:{backgroundColor:PANEL,borderRadius:16,padding:16,marginBottom:18,borderWidth:1,borderColor:'#34445E'},
  row:{flexDirection:'row',gap:9,alignItems:'center',marginTop:12},
  rowBetween:{flexDirection:'row',justifyContent:'space-between',alignItems:'center'},
  balance:{fontSize:31,fontWeight:'900',color:GOLD,marginVertical:6},
  muted:{color:MUTED,fontSize:13,lineHeight:19},
  mutedSmall:{color:MUTED,fontSize:11,marginTop:5},
  demoBadge:{fontSize:9,color:'#E5C982',fontWeight:'900',letterSpacing:1},
  button:{backgroundColor:GOLD,paddingVertical:12,paddingHorizontal:13,borderRadius:10,alignItems:'center',justifyContent:'center',marginTop:10},
  outlineButton:{backgroundColor:'transparent',borderWidth:1,borderColor:GOLD},
  buttonText:{color:NAVY,fontWeight:'800',fontSize:12},
  heading:{fontSize:25,fontWeight:'900',color:'#FFFFFF',marginBottom:5},
  subtitle:{fontSize:13,color:MUTED,marginBottom:15},
  hero:{height:150,borderRadius:16,backgroundColor:'#1C2C47',borderWidth:1,borderColor:'#9A793F',alignItems:'center',justifyContent:'center',marginBottom:20},
  heroCrown:{fontSize:30,color:GOLD},
  heroTitle:{fontSize:32,fontWeight:'900',letterSpacing:5,color:GOLD},
  heroSub:{fontSize:9,letterSpacing:3,color:MUTED,marginTop:5},
  sectionTitle:{fontSize:16,fontWeight:'800',color:'#FFFFFF',marginTop:10,marginBottom:8},
  card:{backgroundColor:PANEL,borderRadius:15,padding:15,marginBottom:14,borderWidth:1,borderColor:'#30415B',gap:7},
  goldText:{color:GOLD,fontSize:14,fontWeight:'800'},
  label:{fontSize:12,color:MUTED,marginTop:7},
  input:{backgroundColor:'#0E1A2E',borderWidth:1,borderColor:'#43536B',borderRadius:9,padding:12,color:'#FFFFFF',marginTop:5},
  quick:{flex:1,padding:10,alignItems:'center',borderRadius:8,backgroundColor:'#0E1A2E',borderWidth:1,borderColor:'#43536B'},
  matchRow:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',paddingVertical:20},
  team:{color:'#FFFFFF',fontSize:14,fontWeight:'800',flex:1,textAlign:'center'},
  vs:{color:GOLD,fontWeight:'900',paddingHorizontal:8},
  outcome:{flexDirection:'row',justifyContent:'space-between',padding:12,borderRadius:9,backgroundColor:'#0E1A2E',marginTop:7,borderWidth:1,borderColor:'#33435D'},
  outcomeSelected:{borderColor:GOLD,backgroundColor:'#26344A'},
  outcomeText:{color:'#FFFFFF',fontSize:13},
  odds:{color:GOLD,fontWeight:'900'},
  infoCard:{backgroundColor:'#192740',padding:14,borderRadius:12,marginTop:18},
  historyItem:{flexDirection:'row',alignItems:'center',gap:10,padding:13,backgroundColor:PANEL,borderRadius:10,marginBottom:8},
  historyText:{color:'#FFFFFF',fontSize:12,flex:1},
  avatar:{fontSize:35,color:GOLD},
  checkRow:{flexDirection:'row',gap:10,alignItems:'center',paddingVertical:10},
  tabBar:{flexDirection:'row',justifyContent:'space-around',paddingTop:9,paddingBottom:7,borderTopWidth:1,borderTopColor:'#34425A',backgroundColor:'#101D32'},
  tab:{alignItems:'center',flex:1,gap:3},
  tabLabel:{fontSize:9,color:MUTED},
  footer:{paddingVertical:6,backgroundColor:'#101D32',alignItems:'center'},
  footerText:{fontSize:8,color:MUTED,letterSpacing:1}
});
