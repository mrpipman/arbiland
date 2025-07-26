# BetPlacement


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**bookmaker** | **str** | Nome del bookmaker | 
**market** | **str** | Mercato della scommessa | 
**selection** | **str** | Selezione specifica | 
**odds** | **float** | Quote della scommessa | 
**stake** | **float** | Importo da scommettere | 
**test** | **bool** | Modalità test (non piazza realmente) | [optional] [default to False]

## Example

```python
from arbiboard_sdk.models.bet_placement import BetPlacement

# TODO update the JSON string below
json = "{}"
# create an instance of BetPlacement from a JSON string
bet_placement_instance = BetPlacement.from_json(json)
# print the JSON string representation of the object
print(BetPlacement.to_json())

# convert the object into a dict
bet_placement_dict = bet_placement_instance.to_dict()
# create an instance of BetPlacement from a dict
bet_placement_from_dict = BetPlacement.from_dict(bet_placement_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


