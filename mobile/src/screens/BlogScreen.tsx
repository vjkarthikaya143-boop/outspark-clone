import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { COLORS } from '../constants';

const BLOG_POSTS = [
  {
    id: '1',
    title: 'How to create a LinkedIn impressive profile that gets noticed?',
    excerpt: 'Have you ever wondered how some people are constantly active on LinkedIn...',
    author: 'Laxmi Eturi',
    date: '4 weeks ago',
    category: 'LinkedIn',
  },
  {
    id: '2',
    title: '8 best resume hacks to make your resume stand out',
    excerpt: 'A great resume stands out by clearly communicating intent...',
    author: 'Laxmi Eturi',
    date: '4 weeks ago',
    category: 'Resume',
  },
  {
    id: '3',
    title: 'How to end your resume - Tips for a powerful closing',
    excerpt: 'When reviewing your resume, hiring managers typically focus on...',
    author: 'Laxmi Eturi',
    date: '2 months ago',
    category: 'Resume',
  },
  {
    id: '4',
    title: '15 Expert Tips to Make Your LinkedIn Profile Shine',
    excerpt: 'What used to be just a LinkedIn profile is nowadays a whole new window...',
    author: 'Vinay Mehta',
    date: '7 months ago',
    category: 'LinkedIn',
  },
  {
    id: '5',
    title: 'Resume Headings That Will Make You Shine in 2025',
    excerpt: 'A resume is truly one of the most important career tools...',
    author: 'Vinay Mehta',
    date: '7 months ago',
    category: 'Resume',
  },
  {
    id: '6',
    title: 'Salary Negotiations: How to Ask for More Money',
    excerpt: 'You can feel the negotiation of your salary to be uncomfortable...',
    author: 'Vinay Mehta',
    date: '6 months ago',
    category: 'Career Tips',
  },
];

const CATEGORIES = ['All', 'Resume', 'LinkedIn', 'Career Tips', 'Interview Tips'];

type Props = {
  navigation: NativeStackNavigationProp<any>;
};

export default function BlogScreen({ navigation }: Props) {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Blog</Text>
        <Text style={styles.subtitle}>Career Insights to Accelerate Your Professional Growth</Text>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesContainer}>
        {CATEGORIES.map((cat, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.categoryButton, index === 0 && styles.categoryButtonActive]}
          >
            <Text style={[styles.categoryText, index === 0 && styles.categoryTextActive]}>
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.blogList}>
        {BLOG_POSTS.map((post) => (
          <TouchableOpacity key={post.id} style={styles.blogCard}>
            <View style={styles.blogImage} />
            <View style={styles.blogContent}>
              <View style={styles.blogMeta}>
                <Text style={styles.blogCategory}>{post.category}</Text>
                <Text style={styles.blogDate}>{post.date}</Text>
              </View>
              <Text style={styles.blogTitle}>{post.title}</Text>
              <Text style={styles.blogExcerpt} numberOfLines={2}>{post.excerpt}</Text>
              <View style={styles.blogFooter}>
                <Text style={styles.blogAuthor}>By {post.author}</Text>
                <Text style={styles.readMore}>Read more →</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2025 OutSpark</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: COLORS.primary,
    padding: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  subtitle: {
    fontSize: 14,
    color: '#fff',
    marginTop: 8,
    opacity: 0.9,
  },
  categoriesContainer: {
    paddingHorizontal: 15,
    paddingVertical: 15,
    backgroundColor: COLORS.lightGray,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#fff',
    marginRight: 10,
  },
  categoryButtonActive: {
    backgroundColor: COLORS.primary,
  },
  categoryText: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: '500',
  },
  categoryTextActive: {
    color: '#fff',
  },
  blogList: {
    padding: 15,
  },
  blogCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 15,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.gray,
  },
  blogImage: {
    height: 150,
    backgroundColor: COLORS.lightGray,
  },
  blogContent: {
    padding: 15,
  },
  blogMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  blogCategory: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: '600',
  },
  blogDate: {
    fontSize: 12,
    color: COLORS.lightText,
  },
  blogTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 8,
  },
  blogExcerpt: {
    fontSize: 14,
    color: COLORS.lightText,
    lineHeight: 20,
  },
  blogFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray,
  },
  blogAuthor: {
    fontSize: 12,
    color: COLORS.lightText,
  },
  readMore: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '500',
  },
  footer: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: COLORS.secondary,
  },
  footerText: {
    color: '#fff',
    opacity: 0.8,
  },
});
