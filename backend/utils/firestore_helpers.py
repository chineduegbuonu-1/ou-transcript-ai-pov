"""
Firestore helper utilities for CRUD operations.

This module provides convenient wrapper functions for common Firestore operations
including pagination, filtering, and subcollection management.
"""

from typing import Optional, List, Dict, Any, Tuple
from datetime import datetime
from google.cloud.firestore_v1 import FieldFilter
from firebase_config import get_firestore_db


class FirestoreHelper:
    """Helper class for Firestore CRUD operations."""

    def __init__(self):
        self.db = get_firestore_db()

    def create_document(self, collection: str, data: Dict[str, Any], doc_id: Optional[str] = None) -> str:
        """
        Create a new document in Firestore.

        Args:
            collection: Collection name
            data: Document data
            doc_id: Optional document ID. If None, Firestore generates one.

        Returns:
            Document ID
        """
        if not self.db:
            raise Exception("Firestore not initialized")

        # Add timestamps
        data['created_at'] = datetime.utcnow()
        data['updated_at'] = datetime.utcnow()

        if doc_id:
            doc_ref = self.db.collection(collection).document(doc_id)
            doc_ref.set(data)
            return doc_id
        else:
            doc_ref = self.db.collection(collection).add(data)
            return doc_ref[1].id

    def get_document(self, collection: str, doc_id: str) -> Optional[Dict[str, Any]]:
        """
        Get a single document by ID.

        Args:
            collection: Collection name
            doc_id: Document ID

        Returns:
            Document data or None if not found
        """
        if not self.db:
            raise Exception("Firestore not initialized")

        doc_ref = self.db.collection(collection).document(doc_id)
        doc = doc_ref.get()

        if doc.exists:
            data = doc.to_dict()
            data['id'] = doc.id
            return data
        return None

    def update_document(self, collection: str, doc_id: str, data: Dict[str, Any]) -> bool:
        """
        Update an existing document.

        Args:
            collection: Collection name
            doc_id: Document ID
            data: Fields to update

        Returns:
            True if successful, False if document not found
        """
        if not self.db:
            raise Exception("Firestore not initialized")

        doc_ref = self.db.collection(collection).document(doc_id)

        if not doc_ref.get().exists:
            return False

        # Update timestamp
        data['updated_at'] = datetime.utcnow()

        doc_ref.update(data)
        return True

    def delete_document(self, collection: str, doc_id: str) -> bool:
        """
        Delete a document.

        Args:
            collection: Collection name
            doc_id: Document ID

        Returns:
            True if successful
        """
        if not self.db:
            raise Exception("Firestore not initialized")

        doc_ref = self.db.collection(collection).document(doc_id)
        doc_ref.delete()
        return True

    def list_documents(
        self,
        collection: str,
        filters: Optional[List[Tuple[str, str, Any]]] = None,
        order_by: Optional[str] = None,
        limit: int = 100,
        offset: int = 0
    ) -> Tuple[List[Dict[str, Any]], int]:
        """
        List documents with optional filtering, ordering, and pagination.

        Args:
            collection: Collection name
            filters: List of (field, operator, value) tuples
            order_by: Field to order by
            limit: Maximum number of documents to return
            offset: Number of documents to skip

        Returns:
            Tuple of (documents list, total count)
        """
        if not self.db:
            raise Exception("Firestore not initialized")

        query = self.db.collection(collection)

        # Apply filters
        if filters:
            for field, operator, value in filters:
                query = query.where(filter=FieldFilter(field, operator, value))

        # Apply ordering
        if order_by:
            query = query.order_by(order_by)

        # Get total count (for pagination metadata)
        # Note: In production, you might want to cache this or use aggregation queries
        total_count = len(list(query.stream()))

        # Apply pagination
        if offset > 0:
            query = query.offset(offset)

        query = query.limit(limit)

        # Execute query
        docs = query.stream()

        results = []
        for doc in docs:
            data = doc.to_dict()
            data['id'] = doc.id
            results.append(data)

        return results, total_count

    def search_documents(
        self,
        collection: str,
        search_field: str,
        search_value: str,
        limit: int = 10
    ) -> List[Dict[str, Any]]:
        """
        Simple text search (starts with) for autocomplete functionality.

        Note: For full-text search, consider using a service like Algolia or Elasticsearch.

        Args:
            collection: Collection name
            search_field: Field to search in
            search_value: Value to search for
            limit: Maximum results

        Returns:
            List of matching documents
        """
        if not self.db:
            raise Exception("Firestore not initialized")

        # Firestore range query for "starts with" search
        end_value = search_value[:-1] + chr(ord(search_value[-1]) + 1)

        query = (self.db.collection(collection)
                 .where(filter=FieldFilter(search_field, ">=", search_value))
                 .where(filter=FieldFilter(search_field, "<", end_value))
                 .limit(limit))

        results = []
        for doc in query.stream():
            data = doc.to_dict()
            data['id'] = doc.id
            results.append(data)

        return results

    def create_subcollection_document(
        self,
        collection: str,
        doc_id: str,
        subcollection: str,
        data: Dict[str, Any],
        subdoc_id: Optional[str] = None
    ) -> str:
        """
        Create a document in a subcollection.

        Args:
            collection: Parent collection name
            doc_id: Parent document ID
            subcollection: Subcollection name
            data: Document data
            subdoc_id: Optional subcollection document ID

        Returns:
            Subcollection document ID
        """
        if not self.db:
            raise Exception("Firestore not initialized")

        data['created_at'] = datetime.utcnow()
        data['updated_at'] = datetime.utcnow()

        parent_ref = self.db.collection(collection).document(doc_id)

        if subdoc_id:
            subdoc_ref = parent_ref.collection(subcollection).document(subdoc_id)
            subdoc_ref.set(data)
            return subdoc_id
        else:
            subdoc_ref = parent_ref.collection(subcollection).add(data)
            return subdoc_ref[1].id

    def list_subcollection_documents(
        self,
        collection: str,
        doc_id: str,
        subcollection: str,
        limit: int = 100
    ) -> List[Dict[str, Any]]:
        """
        List documents in a subcollection.

        Args:
            collection: Parent collection name
            doc_id: Parent document ID
            subcollection: Subcollection name
            limit: Maximum documents to return

        Returns:
            List of documents
        """
        if not self.db:
            raise Exception("Firestore not initialized")

        parent_ref = self.db.collection(collection).document(doc_id)
        query = parent_ref.collection(subcollection).limit(limit)

        results = []
        for doc in query.stream():
            data = doc.to_dict()
            data['id'] = doc.id
            results.append(data)

        return results

    def batch_create(self, collection: str, documents: List[Dict[str, Any]]) -> List[str]:
        """
        Batch create multiple documents.

        Args:
            collection: Collection name
            documents: List of document data dictionaries

        Returns:
            List of created document IDs
        """
        if not self.db:
            raise Exception("Firestore not initialized")

        batch = self.db.batch()
        doc_ids = []
        timestamp = datetime.utcnow()

        for doc_data in documents:
            doc_ref = self.db.collection(collection).document()
            doc_data['created_at'] = timestamp
            doc_data['updated_at'] = timestamp
            batch.set(doc_ref, doc_data)
            doc_ids.append(doc_ref.id)

        batch.commit()
        return doc_ids

    def batch_delete(self, collection: str, doc_ids: List[str]) -> bool:
        """
        Batch delete multiple documents.

        Args:
            collection: Collection name
            doc_ids: List of document IDs to delete

        Returns:
            True if successful
        """
        if not self.db:
            raise Exception("Firestore not initialized")

        batch = self.db.batch()

        for doc_id in doc_ids:
            doc_ref = self.db.collection(collection).document(doc_id)
            batch.delete(doc_ref)

        batch.commit()
        return True


# Singleton instance
firestore_helper = FirestoreHelper()
