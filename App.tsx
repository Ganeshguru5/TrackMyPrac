import React, { useEffect, useState } from 'react';
import { Image, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native';
import { Chip, Icon, PaperProvider, Searchbar } from 'react-native-paper';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { VerticalStatusProgress } from 'react-native-vertical-status-progress';
import parcels from './dummyData';
import { startCase } from 'lodash';
import dayjs from 'dayjs';


function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const [data, setData] = useState<any>(null);
  const [parcelData, setParcelData] = useState<any>({})

  const searchPackage = (package_id : string) => {
    console.log(package_id, 'this is package id')
    const data = parcels.find(item => {
      return item.id === package_id
    })
    if(!data) {
      setData(null)
      return null
    }
    console.log(data, 'this is data')
    setParcelData(data)
    const { trackingHistory=[] } = data
    const { id } = data
    const modifiedData = trackingHistory.map((item, index) => {
      const { status, details, location, timestamp } = item
      return {
        title: startCase(status),
        subtitle: details,
        status: index === 3 ? 'placed' : undefined,
        renderContent: (
          <View>
            <Text>Tracking ID: {id}</Text>
            <Text>Origin: {location}</Text>
             <Text>
              {dayjs(timestamp).format('DD/MM/YYYY, hh:mm A')}
            </Text>
          </View>
        ),
      }
    })
    setData(modifiedData)
  }

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent data={data} parcelData={parcelData} searchPackage={searchPackage}/>
    </SafeAreaProvider>
  );
}

interface AppContentProps {
  data?: any;
  parcelData?: any;
  searchPackage?: any;
}

const AppContent: React.FC<AppContentProps> = ({ data, parcelData, searchPackage }) =>{
  const safeAreaInsets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    searchPackage(searchQuery)
  },[searchQuery])

  const onChangeSearch = (query: string) => setSearchQuery(query);

  const renderItem = (item: any, setId: any) => {
    const { id, origin, destination } = item
    return (
      <TouchableOpacity onPress={() => setId(id)} key={id} style={{ padding: 10, borderWidth: 1, borderRadius: 10, marginTop: 30, borderColor: '#D3D3D3', flexDirection: 'row',  }}>
        <Image source={require("./src/assets/package.png")} style={{width: 80, height: 80}}/>
        <View style={{ marginLeft: 20, justifyContent: 'center' }}>
          <Text>PACKAGE ID: <Text style={{ fontWeight:'bold' }}>{id}</Text></Text>
           <Text>Origin: {origin}</Text>
            <Text>Destination: {destination}</Text>
        </View>
      </TouchableOpacity>
    )
  }

  const { origin, destination, currentLocation, id } = parcelData
  return (
    <PaperProvider>
      <View style={styles.container}>
        {/* Header */}
        <View style={{ justifyContent: 'center', alignItems: 'center', marginBottom: 20 }}>
          <Text style={{ fontSize: 20, fontWeight: 'bold' }}>TrackMyPrac</Text>
        </View>

        {/* Search Bar */}
        <Searchbar
          placeholder="ENTER YOUR ID - TMP1234"
          onChangeText={onChangeSearch}
          value={searchQuery}
          placeholderTextColor="grey"
          iconColor="grey"
          inputStyle={{
            color: 'black'
          }}
          style={styles.searchbar}
        />        
        <ScrollView>
          {
            data ? (
            <View style={styles.InnerContainer}>
              {/* Parcel Details */}
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', padding: 15, }}>
                <View>
                  <View>
                    <Text>Tracking ID</Text>
                    <Text style={{ fontWeight: 'bold' }}>{id}</Text>
                  </View>
                  <View style={{ marginTop: 30 }}>
                    <Text>Current Location</Text>
                    <Text style={{ fontWeight: 'bold' }}>{currentLocation}</Text>
                  </View>
                </View>
                <View>
                  <Chip>Exception</Chip>
                </View>
              </View>
              {/* Parcel Details */}
              {/* FROM AND TO */}
              <View style={{ padding: 10, backgroundColor: 'white', paddingVertical: 20, flexDirection: 'row', justifyContent: 'space-between' }}>
                <View style={{ flexDirection: 'row' }}>
                  <Icon source="map-marker" size={25} color="#6366F1" />
                  <View style={{ marginLeft: 10 }}>
                    <Text>From</Text>
                    <Text style={{ fontWeight: 'bold' }}>{origin}</Text>
                  </View>
                </View>
                <View style={{ flexDirection: 'row' }}>
                  <Icon source="map-marker" size={25} color="#22C55E" />
                  <View style={{ marginLeft: 10 }}>
                    <Text>To</Text>
                    <Text style={{ fontWeight: 'bold' }}>{destination}</Text>
                  </View>
                </View>
              </View>
              {/* FROM AND TO */}
              {/* TRACKING HISTORY */}
              <View style={{ marginTop: 10, padding: 15 }}>
                <Text style={{ fontWeight: 'bold', fontSize: 17 }}>Tracking History</Text>
                <View style={{ marginTop: 20 }}>
                  <VerticalStatusProgress
                    statuses={data}
                    currentStatus="placed"
                    showLastStick={true}
                    statusColors={{
                      prevBallColor: '#22C55E',      // completed step
                      currentBallColor: 'red',   // active/current step
                      futureBallColor: '#D1D5DB',    // pending/future step
                      prevStickColor: '#22C55E',
                      currentStickColor: '#D3D3D3',
                      futureStickColor: '#D1D5DB',
                      prevTitleColor: '#111827',
                      currentTitleColor: 'black',
                      futureTitleColor: '#6B7280',
                      prevSubtitleColor: '#4B5563',
                      currentSubtitleColor: 'grey',
                      futureSubtitleColor: '#9CA3AF',
                    }}
                    showOrder={false}
                    accordion={true}
                    openAccordionStatus={true}
                    containerStyle={{ paddingVertical: 10 }}
                  />
                </View>
              </View>
              {/* TRACKING HISTORY */}
            </View>            
            ) : null
          }
          <Text style={{ marginTop: 20, fontWeight: 'bold' }}>SAVED PACKAGES ({parcels.length})</Text>
          {
            parcels.length && !data ? (
              <View>
                {
                  parcels.map(item => {
                    return renderItem(item, setSearchQuery)
                  })
                }
              </View>
            ) : null
          }
        </ScrollView>
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    paddingTop: 15,
    paddingHorizontal: 15,
  },
  searchbar: {
    fontSize: 13,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: 'black',
  },
  InnerContainer: {
    backgroundColor:"#F8FAFC",
    // padding: 10,
    paddingBottom:20,
    marginTop: 20,
    borderRadius: 10,
  }
});

export default App;
