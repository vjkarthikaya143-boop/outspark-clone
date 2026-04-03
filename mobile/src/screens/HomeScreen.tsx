import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { COLORS, PRODUCTS, TESTIMONIALS, TRUSTED_BY, CAREER_STAGES } from '../constants';

type Props = {
  navigation: NativeStackNavigationProp<any>;
};

export default function HomeScreen({ navigation }: Props) {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Power of AI in your resume</Text>
        <Text style={styles.heroSubtitle}>10x your shortlisting chances with AI Powered customized Resumes</Text>
        <Text style={styles.heroDesc}>Our AI knows what employers look for in candidates across 150 roles. Get your own customized AI powered resume.</Text>
        <TouchableOpacity 
          style={styles.ctaButton}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.ctaText}>Make my resume</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.stats}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>15K+</Text>
          <Text style={styles.statLabel}>LinkedIn profiles</Text>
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
          <TouchableOpacity 
            key={product.id} 
            style={styles.productCard}
            onPress={() => navigation.navigate('ProductDetail', { productId: product.id })}
          >
            <Text style={styles.productTitle}>{product.title}</Text>
            <Text style={styles.productDesc}>{product.description}</Text>
            <View style={styles.priceRow}>
              <Text style={styles.price}>₹{product.price}</Text>
              {product.originalPrice && (
                <Text style={styles.originalPrice}>₹{product.originalPrice}</Text>
              )}
            </View>
            <TouchableOpacity 
              style={styles.productButton}
              onPress={() => navigation.navigate('ProductDetail', { productId: product.id })}
            >
              <Text style={styles.productButtonText}>Get Started</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Why Choose OutSpark</Text>
        <View style={styles.featuresGrid}>
          <View style={styles.featureCard}>
            <Text style={styles.featureEmoji}>🎯</Text>
            <Text style={styles.featureTitle}>Tailored</Text>
            <Text style={styles.featureDesc}>to your career goals</Text>
          </View>
          <View style={styles.featureCard}>
            <Text style={styles.featureEmoji}>🤖</Text>
            <Text style={styles.featureTitle}>AI Powered</Text>
            <Text style={styles.featureDesc}>driven by experts</Text>
          </View>
          <View style={styles.featureCard}>
            <Text style={styles.featureEmoji}>📋</Text>
            <Text style={styles.featureTitle}>ATS Friendly</Text>
            <Text style={styles.featureDesc}>industry templates</Text>
          </View>
          <View style={styles.featureCard}>
            <Text style={styles.featureEmoji}>✅</Text>
            <Text style={styles.featureTitle}>Proven Results</Text>
            <Text style={styles.featureDesc}>100K+ success stories</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Wherever You Are in Your Career</Text>
        <View style={styles.careerStages}>
          {CAREER_STAGES.map((stage, index) => (
            <View key={index} style={styles.careerCard}>
              <Text style={styles.careerNumber}>0{index + 1}</Text>
              <Text style={styles.careerTitle}>{stage.title}</Text>
              <Text style={styles.careerSubtitle}>{stage.subtitle}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.trustedSection}>
        <Text style={styles.trustedTitle}>Trusted by Professionals who've worked at</Text>
        <View style={styles.trustedLogos}>
          {TRUSTED_BY.slice(0, 8).map((company, index) => (
            <Text key={index} style={styles.trustedLogo}>{company}</Text>
          ))}
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Your Dream Job Starts with the Right Resume & LinkedIn Profile</Text>
        <TouchableOpacity 
          style={styles.ctaButton}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.ctaText}>Make my resume</Text>
        </TouchableOpacity>
        <View style={styles.footerLinks}>
          <TouchableOpacity><Text style={styles.footerLink}>About</Text></TouchableOpacity>
          <TouchableOpacity><Text style={styles.footerLink}>Blog</Text></TouchableOpacity>
          <TouchableOpacity><Text style={styles.footerLink}>Privacy</Text></TouchableOpacity>
          <TouchableOpacity><Text style={styles.footerLink}>Terms</Text></TouchableOpacity>
        </View>
        <Text style={styles.copyright}>© 2025 OutSpark. All rights reserved.</Text>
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
    paddingTop: 60,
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
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  featureCard: {
    width: '48%',
    backgroundColor: COLORS.lightGray,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  featureEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },
  featureDesc: {
    fontSize: 12,
    color: COLORS.lightText,
    marginTop: 4,
    textAlign: 'center',
  },
  careerStages: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  careerCard: {
    width: '30%',
    backgroundColor: COLORS.lightGray,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  careerNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  careerTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.text,
    marginTop: 5,
    textAlign: 'center',
  },
  careerSubtitle: {
    fontSize: 10,
    color: COLORS.lightText,
    marginTop: 2,
    textAlign: 'center',
  },
  trustedSection: {
    padding: 20,
    backgroundColor: COLORS.lightGray,
  },
  trustedTitle: {
    fontSize: 14,
    color: COLORS.lightText,
    textAlign: 'center',
    marginBottom: 15,
  },
  trustedLogos: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  trustedLogo: {
    fontSize: 12,
    color: '#999',
    fontWeight: '500',
    marginHorizontal: 10,
    marginVertical: 5,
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
  footerLinks: {
    flexDirection: 'row',
    marginTop: 20,
    marginBottom: 20,
  },
  footerLink: {
    color: '#fff',
    marginHorizontal: 10,
    opacity: 0.8,
  },
  copyright: {
    color: '#fff',
    opacity: 0.6,
    fontSize: 12,
  },
});
