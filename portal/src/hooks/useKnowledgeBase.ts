import { useState, useEffect, useCallback } from 'react';
import type { KnowledgeBase, Document, SearchResult, KBStats } from '@/types/knowledgeBase';
import { knowledgeBaseService } from '@/services/knowledgeBaseService';

export function useKnowledgeBase(kbId?: string) {
  const [knowledgeBases, setKnowledgeBases] = useState<KnowledgeBase[]>([]);
  const [currentKB, setCurrentKB] = useState<KnowledgeBase | null>(null);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [stats, setStats] = useState<KBStats | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadList = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await knowledgeBaseService.getList();
      setKnowledgeBases(data);
      setError(null);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loadDetail = useCallback(async (id: string) => {
    setIsLoading(true);
    try {
      const data = await knowledgeBaseService.getDetail(id);
      setCurrentKB(data || null);
      setError(null);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loadDocuments = useCallback(async (id: string) => {
    setIsLoading(true);
    try {
      const data = await knowledgeBaseService.getDocuments(id);
      setDocuments(data);
      setError(null);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const search = useCallback(async (id: string, query: string) => {
    setIsLoading(true);
    try {
      const results = await knowledgeBaseService.search(id, query);
      setSearchResults(results);
      setError(null);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loadStats = useCallback(async (id: string) => {
    try {
      const data = await knowledgeBaseService.getStats(id);
      setStats(data);
    } catch (err) {
      // silently fail for stats
    }
  }, []);

  useEffect(() => {
    loadList();
  }, [loadList]);

  useEffect(() => {
    if (kbId) {
      loadDetail(kbId);
      loadDocuments(kbId);
      loadStats(kbId);
    }
  }, [kbId, loadDetail, loadDocuments, loadStats]);

  return {
    knowledgeBases,
    currentKB,
    documents,
    searchResults,
    stats,
    isLoading,
    error,
    loadList,
    loadDetail,
    loadDocuments,
    search,
    loadStats,
  };
}
