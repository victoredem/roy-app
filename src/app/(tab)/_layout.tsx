
import { Tabs } from 'expo-router';
import  Ionicons  from '@expo/vector-icons/Ionicons'


export default function TabLayout() {
  return (
    <Tabs screenOptions={{title:'Techcrush', tabBarStyle:{borderRadius:50, margin:30, backgroundColor:'yellow'}, }}>
      <Tabs.Screen 
      options={{
        headerShown:false, 
        title:"dashboard", 
      tabBarIcon: ({ color,size,focused }) => (
        <Ionicons 
        
        name={focused ? "home" :"home-outline"} size={size} Color={color} />),
        }}
        name="home">
      </Tabs.Screen>
      
      <Tabs.Screen options=
      {{headerShown: false,
      title:"Profile", tabBarIcon: ({ color,size,focused }) => (
        <Ionicons name={focused ? 'person':'person-outline'} size={size} Color={color} />)  
      
      }} name="profile"></Tabs.Screen>
        <Tabs.Screen options={{headerShown: false, title: "settings",   
            tabBarIcon: ({ color,size,focused }) => (
        <Ionicons name={focused ? "settings":'settings-outline'} size={size} Color={color} />)
        }} name="settings"></Tabs.Screen>
    </Tabs>
  );
}
