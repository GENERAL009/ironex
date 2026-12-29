from typing import Any, Dict, List

def get_multilingual_field(obj: Any, field_name: str) -> Dict[str, Any]:
    """
    Extracts multi-language fields from a model instance.
    Expects fields like {field_name}_en, {field_name}_ru, {field_name}_uz.
    """
    return {
        "en": getattr(obj, f"{field_name}_en", None),
        "ru": getattr(obj, f"{field_name}_ru", None),
        "uz": getattr(obj, f"{field_name}_uz", None),
    }

def to_dict_multilingual(obj: Any, fields: List[str], other_fields: List[str] = None) -> Dict[str, Any]:
    """
    Converts a model instance to a dictionary, handling multi-language fields automatically.
    """
    result = {}
    
    # Handle multi-language fields
    for field in fields:
        result[field] = get_multilingual_field(obj, field)
    
    # Handle normal fields
    if other_fields:
        for field in other_fields:
            result[field] = getattr(obj, field, None)
            
    return result
