import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Image, Dimensions } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { COLORS, PRODUCTS, TESTIMONIALS } from '../constants';

type Props = {
  navigation: NativeStackNavigationProp<any>;
};

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }: Props) {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Power of AI in your resume</Text>
        <Text style={styles.heroSubtitle}>10x your shortlisting chances with AI Powered customized Resumes</Text>
        <Text style={styles.heroDesc}>Our AI knows what employers look for in candidates across 150 roles. Get your own customized AI powered resume.</Text>
        <TouchableOpacity style={styles.ctaButton}>
          <Text style={styles.ctaText}>Make my resume</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.stats}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>15K+</Text>
          <Text style={styles.statLabel}>LinkedIn profiles processed</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>100K+</Text>
          <Text style={styles.statLabel}>Resumes created</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Real People. Real Results. Real Talk.</Text>
        {TESTIMONIALS.slice(0, 3).map((item) => (
          <View key={item.id} style={styles.testimonialCard}>
            <Text style={styles.testimonialText}>"{item.text}"</Text>
            <Text style={styles.testimonialName}>- {item.name}</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Our Products</Text>
        {PRODUCTS.map((product) => (
          <TouchableOpacity key={product.id} style={styles.productCard}>
            <Text style={styles.productTitle}>{product.title}</Text>
            <Text style={styles.productDesc}>{product.description}</Text>
            <View style={styles.priceRow}>
              <Text style={styles.price}>₹{product.price}</Text>
              {product.originalPrice && (
                <Text style={styles.originalPrice}>₹{product.originalPrice}</Text>
              )}
            </View>
            <TouchableOpacity style={styles.productButton}>
              <Text style={styles.productButtonText}>Get Started</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Why Choose OutSpark</Text>
        <View style={styles.featuresList}>
          <Text style={styles.featureItem}>✓ Tailored to your career goals</Text>
          <Text style={styles.featureItem}>✓ Driven by experts and powered by AI</Text>
          <Text style={styles.featureItem}>✓ Industry-specific and ATS-friendly templates</Text>
          <Text style={styles.featureItem}>✓ Proven to help 100K+ land better jobs faster</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Your Dream Job Starts with the Right Resume & LinkedIn Profile</Text>
        <TouchableOpacity style={styles.ctaButton}>
          <Text style={styles.ctaText}>Make my resume</Text>
        </TouchableOpacity>
        <Text style={styles.copyright}>© 2025 OutSpark</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  hero: {
    backgroundColor: COLORS.primary,
    padding: 30,
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  heroSubtitle: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    marginTop: 10,
  },
  heroDesc: {
    fontSize: 14,
    color: '#fff',
    textAlign: 'center',
    marginTop: 10,
    opacity: 0.9,
  },
  ctaButton: {
    backgroundColor: '#fff',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    marginTop: 20,
  },
  ctaText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
    backgroundColor: '#FFF5F0',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.lightText,
    marginTop: 4,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 20,
    textAlign: 'center',
  },
  testimonialCard: {
    backgroundColor: '#FFF',
    padding: 15,
    marginBottom: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#EEE',
  },
  testimonialText: {
    fontSize: 14,
    color: COLORS.text,
    fontStyle: 'italic',
  },
  testimonialName: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 10,
    color: COLORS.primary,
  },
  productCard: {
    backgroundColor: '#FFF',
    padding: 20,
    marginBottom: 15,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#EEE',
  },
  productTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  productDesc: {
    fontSize: 14,
    color: COLORS.lightText,
    marginTop: 8,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  originalPrice: {
    fontSize: 16,
    color: COLORS.lightText,
    textDecorationLine: 'line-through',
    marginLeft: 10,
  },
  productButton: {
    backgroundColor: COLORS.primary,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 15,
  },
  productButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  featuresList: {
    backgroundColor: '#F8F9FA',
    padding: 20,
    borderRadius: 10,
  },
  featureItem: {
    fontSize: 16,
    color: COLORS.text,
    marginBottom: 12,
  },
  footer: {
    padding: 30,
    backgroundColor: COLORS.secondary,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20,
  },
  copyright: {
    color: '#fff',
    marginTop: 30,
    opacity: 0.7,
  },
});
