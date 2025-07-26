# SureBetLeg


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**bookmaker** | **str** | Nome del bookmaker | 
**selection** | **str** | Selezione scommessa | 
**odds** | **float** | Quote della scommessa | 
**stake** | **float** | Importo da scommettere | 

## Example

```python
from arbiboard_sdk.models.sure_bet_leg import SureBetLeg

# TODO update the JSON string below
json = "{}"
# create an instance of SureBetLeg from a JSON string
sure_bet_leg_instance = SureBetLeg.from_json(json)
# print the JSON string representation of the object
print(SureBetLeg.to_json())

# convert the object into a dict
sure_bet_leg_dict = sure_bet_leg_instance.to_dict()
# create an instance of SureBetLeg from a dict
sure_bet_leg_from_dict = SureBetLeg.from_dict(sure_bet_leg_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


